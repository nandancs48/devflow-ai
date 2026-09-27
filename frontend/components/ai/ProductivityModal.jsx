"use client";

import {
  useState,
  useEffect,
} from "react";

import {
  useQuery,
  useQueryClient,
  useMutation,
} from "@tanstack/react-query";

import {
  X,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  getProductivityInsights,
  refreshProductivityInsights,
} from "@/services/productivityService";



export default function ProductivityModal({
  open,
  onClose,
  projectId,
}) {

    const [
  refreshing,
  setRefreshing,
] = useState(false);

  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({

    queryKey: [
      "productivity",
      projectId,
    ],

    queryFn: () =>
      getProductivityInsights(
        projectId
      ),

    enabled:
      open && !!projectId,

  });

  const refreshMutation =
  useMutation({

    mutationFn: () =>
      refreshProductivityInsights(
        projectId
      ),

    onSuccess: (data) => {

      queryClient.setQueryData(

        [
          "productivity",
          projectId,
        ],

        data

      );

      toast.success(
        "AI Insights refreshed."
      );

    },

    onError: () => {

      toast.error(
        "Unable to refresh AI insights."
      );

    },

  });

  const handleRefresh =
async () => {

  try {

    setRefreshing(true);

    await queryClient.invalidateQueries({

      queryKey: [

        "productivity",
        projectId,

      ],

    });

    await refetch({

      refresh: true,

    });

    toast.success(

      "Insights refreshed."

    );

  }

  finally {

    setRefreshing(false);

  }

};

  if (!open) {
    return null;
  }

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950">

        {/* HEADER */}

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-5">

          <div>

            <div className="flex items-center gap-2">

              <Sparkles
                className="text-violet-400"
                size={22}
              />

              <h2 className="text-2xl font-bold">

                AI Productivity Insights

              </h2>

            </div>

            <p className="mt-2 text-sm text-slate-400">

              AI powered sprint analysis using Gemini

            </p>

          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                refreshMutation.mutate()
              }

              disabled={
                refreshMutation.isPending
              }
              className="rounded-lg border border-slate-700 bg-slate-900 p-2 hover:border-cyan-500"
            >

              <RefreshCw
                size={18}
                className={
                refreshMutation.isPending
                ? "animate-spin"
                : ""
                }
              />

            </button>

            <button
              onClick={onClose}
              className="rounded-lg border border-slate-700 bg-slate-900 p-2 hover:border-red-500"
            >

              <X size={18} />

            </button>

          </div>

        </div>

        {/* BODY */}

        <div className="p-6">

          {isLoading && (

            <div className="flex h-80 items-center justify-center">

              <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-violet-400"/>

            </div>

          )}

          {isError && (

            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">

              Unable to load AI Insights.

            </div>

          )}

          {!isLoading &&
            !isError &&
            data?.message && (

            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-5 text-yellow-300">

              {data.message}

            </div>

          )}

          {!isLoading &&
  !isError &&
  data?.statistics && (

    <>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">

        <StatCard
          title="Total Tasks"
          value={data.statistics.total}
        />

        <StatCard
          title="Completed"
          value={data.statistics.completed}
        />

        <StatCard
          title="Completion Rate"
          value={`${data.statistics.completionRate}%`}
        />

        <StatCard
          title="Todo"
          value={data.statistics.todo}
        />

        <StatCard
          title="In Progress"
          value={data.statistics.inProgress}
        />

        <StatCard
          title="Review"
          value={data.statistics.review}
        />

        <StatCard
          title="Overdue"
          value={data.statistics.overdue}
        />

        <StatCard
          title="High Priority"
          value={data.statistics.high}
        />

        <StatCard
          title="Medium Priority"
          value={data.statistics.medium}
        />

        <StatCard
          title="Low Priority"
          value={data.statistics.low}
        />

      </div>

      {/* AI Analysis */}

<div className="mt-8 rounded-xl border border-violet-500/20 bg-slate-900 p-6">

  <div className="flex items-center justify-between">

    <div>

      <h3 className="text-xl font-semibold text-white">
        Gemini AI Analysis
      </h3>

      <p className="mt-1 text-sm text-slate-400">
        AI-generated productivity insights for this project.
      </p>

    </div>

    <button
  onClick={async () => {

    await navigator.clipboard.writeText(
      data.aiInsights
    );

    toast.success(
      "AI analysis copied."
    );

  }}
  className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:border-cyan-500"
>

  Copy

</button>

  </div>

  <div className="mt-6 rounded-xl bg-slate-950 p-5">

    <pre className="whitespace-pre-wrap text-sm leading-7 text-slate-300">

      {data.aiInsights}

    </pre>

  </div>

</div>

    </>

)}

        </div>

      </div>

    </div>

  );

}

function StatCard({
  title,
  value,
}) {

  return (

    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold text-white">
        {value}
      </p>

    </div>

  );

}