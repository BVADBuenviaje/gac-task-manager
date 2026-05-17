<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Resources\UserResource;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        return response()->json(User::role('employee')->get());
    }

    public function show($id) 
    {
        return new UserResource(User::findOrFail($id));
    }

    public function update(Request $request, $id) 
    {
        $user = User::findOrFail($id);
        
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,'.$user->id,
            'profile_photo' => 'nullable|image|max:2048',
        ]);

        $user->update($request->only('name', 'email'));

        if ($request->hasFile('profile_photo')) {
            $user->clearMediaCollection('avatar');
            $user->addMediaFromRequest('profile_photo')->toMediaCollection('avatar');
        }

        return new UserResource($user);
    }
}