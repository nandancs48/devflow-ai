const prisma = require("../lib/prisma");
const {createActivity,} = require("../services/activityService");
const {createNotification,} = require("../services/notificationService");

const createWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Workspace name is required",
      });
    }

    const workspace =
      await prisma.workspace.create({
        data: {
          name,
          description,
          ownerId: req.user.userId,
        },
      });

      await prisma.workspaceMember.create({
        data: {
        workspaceId: workspace.id,
        userId: req.user.userId,
        role: "OWNER",
        },
      });

      await createActivity(
        req.user.userId,
        `Created workspace ${workspace.name}`);

    res.status(201).json(workspace);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getWorkspaces = async (req, res) => {

  try {

    const memberships =
      await prisma.workspaceMember.findMany({

        where: {
          userId: req.user.userId,
        },

        include: {

          workspace: {

            select: {

              id: true,

              name: true,

              description: true,

              ownerId: true,

              createdAt: true,

              updatedAt: true,

            },

          },

        },

        orderBy: {

          joinedAt: "desc",

        },

      });

    const workspaces =
      memberships.map(
        (membership) =>
          membership.workspace
      );

    res.json(workspaces);

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

};

const getWorkspaceById = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace =
await prisma.workspace.findFirst({

    where:{

        id,

        members:{

            some:{

                userId:req.user.userId

            }

        }

    }

});

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found",
      });
    }

    res.json(workspace);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const deleteWorkspace = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace =
      await prisma.workspace.findFirst({
        where: {
          id,
          ownerId: req.user.userId,
        },
      });

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found",
      });
    }

    await prisma.workspace.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Workspace deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const checkWorkspaceOwner = async (
    workspaceId,
    userId
) => {

    const workspace =
    await prisma.workspace.findUnique({
        where:{
            id:workspaceId
        }
    });

    if(!workspace){

        return null;

    }

    if(workspace.ownerId !== userId){

        return false;

    }

    return workspace;

};

const inviteMember = async (
    req,
    res
) => {

    try{

        const workspaceId =
        req.params.id;

        const { email } =
        req.body;

        const workspace =
        await checkWorkspaceOwner(
            workspaceId,
            req.user.userId
        );

        if(workspace === null){

            return res.status(404).json({

                message:
                "Workspace not found"

            });

        }

        if(workspace === false){

            return res.status(403).json({

                message:
                "Only owner can invite members"

            });

        }

        const user =
        await prisma.user.findUnique({

            where:{
                email
            }

        });

        if(!user){

            return res.status(404).json({

                message:
                "User not found"

            });

        }

        const existing =
        await prisma.workspaceMember.findUnique({

            where:{
                userId_workspaceId:{

                    userId:user.id,

                    workspaceId

                }
            }

        });

        if(existing){

            return res.status(400).json({

                message:
                "User already exists"

            });

        }

        const member =
        await prisma.workspaceMember.create({

            data:{

                userId:user.id,

                workspaceId

            }

        });

        

        await createNotification(
          user.id,
          "Workspace Invitation",
          `You were added to "${workspace.name}".`,
          "MEMBER_JOIN"
        );

        const io = req.app.get("io");
        if (io) {
          io.to(`user_${user.id}`).emit("notification", {
            title: "Workspace Invitation",
            message: `You were added to "${workspace.name}".`,
          });
        }

        

        await createActivity(

            req.user.userId,

            `Invited ${user.email} to ${workspace.name}`

        );

        return res.status(201).json({

            message:
            "Member invited",

            member

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Server Error"

        });

    }

};

const getMembers = async (
    req,
    res
) => {

    try{

        const workspaceId =
        req.params.id;

        const members =
        await prisma.workspaceMember.findMany({

            where:{
                workspaceId
            },

            include:{
                user:{
                    select:{
                        id:true,
                        name:true,
                        email:true,
                        avatar:true
                    }
                }
            }

        });

        res.json(members);

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Server Error"

        });

    }

};

const removeMember = async (
    req,
    res
) => {

    try{

        const workspaceId =
        req.params.id;

        const userId =
        req.params.userId;

        const workspace =
await checkWorkspaceOwner(

    workspaceId,

    req.user.userId

);

if (workspace === null) {

    return res.status(404).json({

        message:
        "Workspace not found"

    });

}

if (workspace === false) {

    return res.status(403).json({

        message:
        "Only workspace owner can remove members"

    });

}

      if (
    userId === workspace.ownerId
) {

    return res.status(400).json({

        message:
        "Owner cannot be removed"

    });

}

        await prisma.workspaceMember.delete({

            where:{

                userId_workspaceId:{

                    userId,

                    workspaceId

                }

            }

        });

        res.json({

            message:
            "Member removed"

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:
            "Server Error"
        });
    }
};

const updateWorkspace = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const workspace = await checkWorkspaceOwner(id, req.user.userId);

    if (workspace === null) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    if (workspace === false) {
      return res.status(403).json({ message: "Only workspace owner can edit workspace" });
    }

    if (name !== undefined && !name.trim()) {
      return res.status(400).json({ message: "Workspace name cannot be empty" });
    }

    const updated = await prisma.workspace.update({
      where: { id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(description !== undefined && { description: description.trim() }),
      },
    });

    await createActivity(
      req.user.userId,
      `Updated workspace ${updated.name}`
    );

    res.json(updated);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  createWorkspace,
  getWorkspaces,
  getWorkspaceById,
  updateWorkspace,
  deleteWorkspace,
  inviteMember,
  getMembers,
  removeMember,
};