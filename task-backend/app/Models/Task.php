<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    // If this line is missing, Laravel will ignore your "title" input!
    protected $fillable = ['title'];
}