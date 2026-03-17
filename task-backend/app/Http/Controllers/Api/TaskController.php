<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task; 
use Illuminate\Http\Request;

class TaskController extends Controller
{
   
    public function index()
    {
        return response()->json(Task::all());
    }

    
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string'
        ]);

        $task = Task::create($validated);

        return response()->json($task);
    }
} 