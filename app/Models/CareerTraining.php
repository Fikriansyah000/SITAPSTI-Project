<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CareerTraining extends Model
{
    protected $table = 'career_training';
    protected $primaryKey = 'training_id';

    protected $fillable = [
        'alumni_id',
        'nama_penyelenggara',
        'tahun',
        'deskripsi',
        'link_detail',
    ];

    public function alumni(): BelongsTo
    {
        return $this->belongsTo(Alumni::class, 'alumni_id', 'alumni_id');
    }
}
