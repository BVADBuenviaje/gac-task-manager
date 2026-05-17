<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EmployeeSeeder extends Seeder
{
    public function run(): void
    {
        $employees = [
            ['name' => 'Alice Whitaker', 'email' => 'alice@example.com'],
            ['name' => 'Bob Vasquez', 'email' => 'bob@example.com'],
            ['name' => 'Charlie Daniels', 'email' => 'charlie@example.com'],
            ['name' => 'Diana Prince', 'email' => 'diana@example.com'],
            ['name' => 'Ethan Hunt', 'email' => 'ethan@example.com'],
            ['name' => 'Fiona Gallagher', 'email' => 'fiona@example.com'],
            ['name' => 'George Clark', 'email' => 'george@example.com'],
            ['name' => 'Hannah Abbott', 'email' => 'hannah@example.com'],
        ];

        foreach ($employees as $emp) {
            $user = User::firstOrCreate(
                ['email' => $emp['email']],
                [
                    'name' => $emp['name'],
                    'password' => Hash::make('password'),
                ]
            );

            if (!$user->hasRole('employee')) {
                $user->assignRole('employee');
            }
        }
    }
}