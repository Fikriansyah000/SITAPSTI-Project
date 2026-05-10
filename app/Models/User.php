<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The table associated with the model (singular to match existing DB).
     */
    protected $table = 'user';

    /**
     * The primary key for the model.
     */
    protected $primaryKey = 'user_id';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'nama_lengkap',
        'email',
        'password',
        'nim_nip',
        'angkatan',
        'nomor_telepon',
        'foto_profil',
        'role',
        'link_linkedin',
        'link_instagram',
        'status_aktif',
        'tanggal_daftar',
        'last_login',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'tanggal_daftar' => 'datetime',
            'last_login' => 'datetime',
            'status_aktif' => 'boolean',
        ];
    }

    /**
     * Get the alumni record associated with the user.
     */
    public function alumni(): HasOne
    {
        return $this->hasOne(Alumni::class, 'user_id', 'user_id');
    }

    /**
     * Accessor for display name (used by Breeze components).
     */
    public function getNameAttribute(): string
    {
        return $this->nama_lengkap;
    }
}
