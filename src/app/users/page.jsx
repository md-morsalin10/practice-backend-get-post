import ModalPage from '@/components/Modal/Modal';
import React from 'react';

const UsersDetails =async () => {
    const res = await fetch("http://localhost:8000/users")
    const users = await res.json();

    console.log(users);
    

    return (
        <div className='container mx-auto'>
            <h2>Total users: {users.length}</h2>
            <div>
                {
                    users.map(user=> 
                    <div 
                    className='border max-w-3xl mx-auto flex justify-between items-center rounded-2xl border-gray-600  text-white my-3 py-5 px-4'
                    key={user.id}>
                        <h2 className='text-xl font-bold'>Name: {user.name}</h2>
                        <h2>Email: {user.email}</h2>
                    </div>)
                }
            </div>
            <div className='flex justify-center items-center py-3'>
                <ModalPage/>
            </div>
        </div>
    );
};

export default UsersDetails;