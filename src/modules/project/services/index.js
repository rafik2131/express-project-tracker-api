import { Project } from '../model/index.js';

export async function createProject(data, userId) {
  const project = new Project({
    ...data,
    owner: userId
  });
  await project.save();
  return project;
}

export async function getProjects(userId, userRole) {
  const query = userRole === 'admin' ? {} : { owner: userId };
  return Project.find(query).populate('owner', 'email').sort({ createdAt: -1 });
}

export async function getProjectById(projectId, userId, userRole) {
  const project = await Project.findById(projectId).populate('owner', 'email');
  
  if (!project) {
    throw new Error('Project not found');
  }

  // Check authorization: admin can access any, member only their own
  if (userRole !== 'admin' && project.owner._id.toString() !== userId) {
    throw new Error('Unauthorized: You can only access your own projects');
  }

  return project;
}

export async function updateProject(projectId, data, userId, userRole) {
  const project = await Project.findById(projectId);
  
  if (!project) {
    throw new Error('Project not found');
  }

  // Check authorization
  if (userRole !== 'admin' && project.owner.toString() !== userId) {
    throw new Error('Unauthorized: You can only update your own projects');
  }

  Object.assign(project, data);
  await project.save();
  return project;
}

export async function deleteProject(projectId, userId, userRole) {
  const project = await Project.findById(projectId);
  
  if (!project) {
    throw new Error('Project not found');
  }

  // Check authorization
  if (userRole !== 'admin' && project.owner.toString() !== userId) {
    throw new Error('Unauthorized: You can only delete your own projects');
  }

  await Project.findByIdAndDelete(projectId);
  return { message: 'Project deleted successfully' };
}

export async function addTaskToProject(projectId, taskData, userId, userRole) {
  const project = await Project.findById(projectId);
  
  if (!project) {
    throw new Error('Project not found');
  }

  // Check authorization
  if (userRole !== 'admin' && project.owner.toString() !== userId) {
    throw new Error('Unauthorized: You can only add tasks to your own projects');
  }

  project.tasks.push(taskData);
  await project.save();
  return project;
}

export async function updateTaskInProject(projectId, taskId, taskData, userId, userRole) {
  const project = await Project.findById(projectId);
  
  if (!project) {
    throw new Error('Project not found');
  }

  // Check authorization
  if (userRole !== 'admin' && project.owner.toString() !== userId) {
    throw new Error('Unauthorized: You can only update tasks in your own projects');
  }

  const task = project.tasks.id(taskId);
  if (!task) {
    throw new Error('Task not found');
  }

  Object.assign(task, taskData);
  await project.save();
  return project;
}

export async function deleteTaskFromProject(projectId, taskId, userId, userRole) {
  const project = await Project.findById(projectId);
  
  if (!project) {
    throw new Error('Project not found');
  }

  // Check authorization
  if (userRole !== 'admin' && project.owner.toString() !== userId) {
    throw new Error('Unauthorized: You can only delete tasks from your own projects');
  }

  project.tasks.id(taskId).deleteOne();
  await project.save();
  return project;
}

