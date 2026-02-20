<?php

namespace App\Services;

use App\Models\Address;
use Illuminate\Support\Facades\DB;

class AddressService
{
    /**
     * Criar um novo endereço (SOLID - Single Responsibility)
     */
    public function create(array $data): Address
    {
        return DB::transaction(function () use ($data) {
            return Address::create([
                'street'       => $data['street'] ?? null,
                'number'       => $data['number'] ?? null,
                'neighborhood' => $data['neighborhood'] ?? null,
                'city'         => $data['city'],
                'state'        => $data['state'],
                'zip_code'     => $data['zip_code'],
                'country'      => $data['country'] ?? 'Brazil',
            ]);
        });
    }

    public function update(Address $address, array $data): bool
    {
        return $address->update($data);
    }

    public function delete(Address $address): bool
    {
        return $address->delete();
    }
}
