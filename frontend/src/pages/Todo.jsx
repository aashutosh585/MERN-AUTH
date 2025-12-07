import React from 'react'
import { Button } from '@/components/ui/button'

const Todo = () => {
    return (
        <div className="min-h-screen bg-green-50">

            <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-green-800">My Notes</h1>
                    <Button className="bg-green-600 hover:bg-green-500">
                        Create New Note
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {/* Placeholder for empty state or list */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
                        <h3 className="font-semibold text-lg text-gray-800 mb-2">Welcome to your notes!</h3>
                        <p className="text-gray-600">Start by clicking the button above to create your first note.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Todo
