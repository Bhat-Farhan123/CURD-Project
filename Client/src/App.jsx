import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

import "flowbite";
import { Button } from "flowbite-react";

function Enquiry() {
  // State for form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id: "",
  });

  // State for table data
  const [enquiries, setEnquiries] = useState([]);

  // Handle input changes
  const getValue = (e) => {
    const inputName = e.target.name;
    const inputValue = e.target.value;

    setFormData({
      ...formData,
      [inputName]: inputValue,
    });
  };

  // Handle form submit
  const saveEnquiry = (e) => {
    e.preventDefault();

    if (formData._id) {
      axios
        .put(`http://localhost:8900/api/update/${formData._id}`, formData)
        .then((res) => {
          toast.success("Enquiry Updated Successfully");
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
            _id: "",
          });
          getAllEnquiry();
        });
    } else {
      const { _id, ...insertData } = formData; //

      axios
        .post("http://localhost:8900/api/insert", insertData)
        .then((res) => {
          console.log(res.data);

          // Add newly saved enquiry to table
          setEnquiries([...enquiries, res.data.data]);

          toast.success(" Enquiry submitted successfully!", {
            position: "top-right",
            autoClose: 3500,
            theme: "light",
            style: {
              background: "rgba(255, 255, 255, 0.15)",
              backdropFilter: "blur(10px)",
              color: "#1e293b",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "16px",
              fontSize: "15px",
              fontWeight: "600",
              boxShadow: "0 8px 32px rgba(31, 38, 135, 0.2)",
            },
          });

          // Clear form
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
          });
        })
        .catch((error) => {
          console.log(error);
          toast.error("Email already exists");
        });
      //-----
    }
  };

  const getAllEnquiry = () => {
    axios
      .get("http://localhost:8900/api/view")
      .then((res) => {
        console.log("Fetched Data:", res.data);

        if (res.data.status === 1) {
          setEnquiries(res.data.enquiryData);
        }
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
      });
  };

  useEffect(() => {
    getAllEnquiry();
  }, []);

  //for deletion the row
  const deleteRow = (id) => {
    axios
      .delete(`http://localhost:8900/api/delete/${id}`)
      .then((res) => {
        console.log(res.data);

        // Remove deleted enquiry from state
        setEnquiries(enquiries.filter((item) => item._id !== id));

        toast.success("Enquiry deleted successfully!", {
          position: "top-right",
          autoClose: 3500,
          theme: "light",
          style: {
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(10px)",
            color: "#1e293b",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: "16px",
            fontSize: "15px",
            fontWeight: "600",
            boxShadow: "0 8px 32px rgba(31, 38, 135, 0.2)",
          },
        });
      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong while deleting");
      });
  };

  let editRow = (id) => {
    axios.get(`http://localhost:8900/api/single/${id}`).then((res) => {
      let data = res.data;
      setFormData(data.enquiry);
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <ToastContainer />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Left Side - Form */}
        <div className="bg-white shadow-lg rounded-xl p-6 md:col-span-2">
          <h2 className="text-3xl font-bold text-center mb-6">Enquiry Form</h2>

          <form onSubmit={saveEnquiry} className="space-y-4">
            {/* Name */}
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={getValue}
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={getValue}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* Phone */}
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={getValue}
              placeholder="Enter your phone number"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* Message */}
            <textarea
              name="message"
              value={formData.message}
              onChange={getValue}
              placeholder="Enter your message"
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {formData._id ? " Update Enquiry" : " Submit Enquiry"}
            </button>
          </form>
        </div>

        {/* Right Side - Table */}
        <div className="bg-white shadow-lg rounded-xl p-4 md:col-span-3">
          <h2 className="text-3xl font-bold text-center mb-6">Enquiry List</h2>

          {enquiries.length === 0 ? (
            <p className="text-center text-gray-500">
              No enquiries submitted yet.
            </p>
          ) : (
            <div className="overflow-x-auto overflow-y-auto max-h-96">
              <table className="w-full border border-gray-300">
                <thead className="bg-blue-600 text-white sticky top-0 z-10">
                  <tr>
                    <th className="p-3 border">Name</th>
                    <th className="p-3 border">Email</th>
                    <th className="p-3 border">Phone</th>
                    <th className="p-3 border">Message</th>
                    <th className="p-3 border">Delete</th>
                    <th className="p-3 border">Edit</th>
                  </tr>
                </thead>

                <tbody>
                  {enquiries.map((item) => (
                    <tr
                      key={item._id}
                      className="text-center hover:bg-gray-100"
                    >
                      <td className="p-3 border">{item.name}</td>
                      <td className="p-3 border">{item.email}</td>
                      <td className="p-3 border">{item.phone}</td>
                      <td className="p-3 border">{item.message}</td>

                      <td className="p-3 border">
                        <button
                          onClick={() => deleteRow(item._id)}
                          className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
                        >
                          Delete
                        </button>
                      </td>

                      <td className="p-3 border">
                        <button
                          onClick={() => editRow(item._id)}
                          className="bg-green-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition "
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Enquiry;
