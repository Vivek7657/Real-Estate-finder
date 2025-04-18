import React, { useState } from 'react'
// import AgentSidebar from './AgentSidebar'
import axios from 'axios'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const AddProperty = () => {

    const getAllStates = async () => {
        const res = await axios.get("/state/getallstates")
        console.log(res.data)
        setstates(res.data.data)
    }

    const getCitiesByStateId = async (id) => {

        const res = await axios.get("city/getcitiesbystate/" + id)
        console.log("city response", res.data)
        setcities(res.data.data)
    }

    const getAreasByCityid = async (id) => {
        const res = await axios.get("/area/getareasbycity/" + id)
        console.log("Area response", res.data)
        setareas(res.data.data)


    }

    const getFurnishingStatus = async () => {
        try {
            const res = await axios.get("/furnishingStatus/getFurnishingStatus")
            console.log("furnishingStatus response: ", res.data)
            setfurnishingStatus(res.data.data || [])
        }
        catch (error) {
            console.error("error fetching furnishing status", error)
        }

    }

    const getAllCategories = async () => {
        try {
            const res = await axios.get("/category/getcat");
            console.log("Category API Response:", res.data);
            setcategories(res.data.data || []);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    useEffect(() => {
        getAllStates()
        getAllCategories()
        getFurnishingStatus()
    }, [])

    const [states, setstates] = useState([])
    const [cities, setcities] = useState([])
    const [areas, setareas] = useState([])
    const [categories, setcategories] = useState([])
    const [furnishingStatus, setfurnishingStatus] = useState([])

    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()

    const submitHandler = async (data) => {
        try {
            data.userId = localStorage.getItem("id")
            console.log("form data:", data)
            console.log("image", data.image[0]) //return array so 0th index (single file)

            const formData = new FormData()
            formData.append("title", data.title)
            formData.append("propertyName", data.propertyName)
            formData.append("description", data.description)
            formData.append("stateId", data.stateId)
            formData.append("cityId", data.cityId)
            formData.append("areaId", data.areaId)
            formData.append("address", data.address)
            formData.append("zipcode", data.zipcode)
            formData.append("basePrice", data.basePrice)
            formData.append("bedrooms", data.bedrooms)
            formData.append("bathrooms", data.bathrooms)
            formData.append("furnishingStatus", data.furnishingStatus)
            formData.append("yearBuilt", data.yearBuilt)
            formData.append("categoryId", data.categoryId)
            formData.append("image", data.image[0])
            formData.append("userId", data.userId)
            formData.append("propertyType", data.propertyType)

            const res = await axios.post("/property/addpropwithfile", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            })
            console.log("API Response:", res.data)
            navigate("/agent/viewmyprop")
        } catch (error) {
            console.error("Error submitting property:", error)
            // You might want to show an error message to the user here
        }
    }

    return (
        <>
            {/* <AgentSidebar> */}
            <div className="p-6 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4">Add Property</h2>
                <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">

                    <input
                        {...register("title")}
                        type="text"
                        name="title"
                        placeholder="Title"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />
                    <input
                        {...register("propertyName")}
                        type="text"
                        name="propertyName"
                        placeholder="Property Name"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />


                    <textarea
                        {...register("description")}
                        name="description"
                        placeholder="Description"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    ></textarea>


                    <select
                        {...register("stateId", { required: true })}
                        className="w-full p-2 rounded border border-gray-300"
                        onChange={(event) => {
                            getCitiesByStateId(event.target.value);
                        }}
                    >
                        <option value="">Select State</option>
                        {states?.map((state) => (
                            <option key={state._id} value={state._id}>{state.name}</option>
                        ))}
                    </select>

                    <select
                        {...register("cityId", { required: true })}
                        className="w-full p-2 rounded border border-gray-300"
                        onChange={(event) => {
                            getAreasByCityid(event.target.value);
                        }}
                    >
                        <option value="">Select City</option>
                        {cities?.map((city) => (
                            <option key={city._id} value={city._id}>{city.name}</option>
                        ))}
                    </select>

                    <select
                        {...register("areaId", { required: true })}
                        className="w-full p-2 rounded border border-gray-300"
                    >
                        <option value="">Select Area</option>
                        {areas?.map((area) => (
                            <option key={area._id} value={area._id}>{area.name}</option>
                        ))}
                    </select>


                    <textarea
                        {...register("address")}
                        name="address"
                        placeholder="Address"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    ></textarea>

                    <input
                        {...register("zipcode")}
                        type="number"
                        name="zipcode"
                        placeholder="Zipcode"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />

                    <input
                        {...register("basePrice")}
                        type="number"
                        name="basePrice"
                        placeholder="Base Price"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />
                    <input
                        {...register("bedrooms")}
                        type="number"
                        name="bedrooms"
                        placeholder="Bedrooms"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />
                    <input
                        {...register("bathrooms")}
                        type="number"
                        name="bathrooms"
                        placeholder="Bathrooms"
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />

                    <select
                        {...register("furnishingStatus", { required: true })}
                        className="w-full p-2 rounded border border-gray-300"
                        onChange={(event) => { getFurnishingStatus(event.target.value) }}
                    >
                        <option value="">Select Furnishing Status</option>
                        {
                            furnishingStatus?.map((fs) => (
                                <option value={fs._id} key={fs._id}>{fs.name}</option>
                            ))
                        }
                    </select>

                    <input
                        {...register("yearBuilt")}
                        type="number"
                        name="yearBuilt"
                        placeholder="Year Built"

                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />

                    <select
                        {...register("categoryId", { required: true })}
                        className="w-full p-2 rounded border border-gray-300"
                        onChange={(event) => { getAllCategories(event.target.value) }}
                    >
                        <option value="">Select category</option>
                        {
                            categories?.map((category) => (
                                <option key={category._id} value={category._id}>{category.name}</option>
                            ))}
                    </select>

                    <select
                        {...register("propertyType", { required: true })}
                        className="w-full p-2 rounded border border-gray-300"
                    >
                        <option value="">Select Property Type</option>
                        <option value="For Rent">For Rent</option>
                        <option value="For Sale">For Sale</option>
                    </select>

                    <input
                        type='file'
                        {...register("image")}
                    >
                    </input>

                    <button type="submit" className="w-full p-2 rounded bg-green-600 hover:bg-green-700 text-white">
                        Submit
                    </button>
                </form>
            </div>
            {/* </AgentSidebar> */}
        </>
    )
}

export default AddProperty
