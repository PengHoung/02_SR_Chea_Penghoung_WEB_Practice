import React from "react";

const userCard = ({ props }) => {
    return(
        <div className="bg-blue-100 shadow-md rounded-lg p-4">
            <h2 className="text-xl text-gray-600 font-bold">
                <span className="font-semibold text-blue-600">Name:</span> {props.names}
            </h2>
            <p className="text-gray-600">
                <span className="font-semibold text-blue-600">Email:</span> {props.email}
            </p>
            <p className="text-gray-600">
                <span className="font-semibold text-blue-600">Phone:</span> {props.phone}
            </p>
            <p className="text-gray-600">
                <span className="font-semibold text-blue-600">Address:</span> {props.address}
            </p>
        </div>
    )
}

export default userCard