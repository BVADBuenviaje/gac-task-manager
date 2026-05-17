<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function myTasks($userId)
    {
        $user = User::findOrFail($userId);
        return response()->json($user->tasks);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'description' => 'required|string',
            'due_date' => 'required|date',
            'user_ids' => 'required|array',
        ]);

        $task = Task::create([
            'title' => $request->title,
            'description' => $request->description,
            'due_date' => $request->due_date,
            'status' => 'pending',
        ]);

        $task->users()->sync($request->user_ids);

        return response()->json([
            'message' => 'Task created and assigned successfully',
            'task' => $task->load('users')
        ], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,in_progress,completed'
        ]);

        $task = Task::findOrFail($id);
        $task->update(['status' => $request->status]);

        return response()->json([
            'message' => 'Status updated successfully',
            'task' => $task
        ]);
    }

    public function index()
    {
        return response()->json(Task::with('users')->get());
    }

    public function destroy($id)
    {
        $task = \App\Models\Task::findOrFail($id);
        $task->users()->detach();
        $task->delete();

        return response()->json([
            'message' => 'Task successfully eradicated from active tracking radar.'
        ]);
    }
}