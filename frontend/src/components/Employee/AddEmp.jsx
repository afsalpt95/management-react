import React, { useEffect, useState } from "react";
import { fetchDepartment } from "../../Utils/EmployeeHelper";
import { toast } from "sonner";
import axios from "../../services/axios";
import { useNavigate } from "react-router-dom";

const AddEmp = () => {
  const [departments, setDepartments] = useState([]);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetchDepartments = async () => {
      const department = await fetchDepartment();

      setDepartments(department);
    };
    fetchDepartments();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
    } else {
      setFormData((prevData) => ({ ...prevData, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataObj = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataObj.append(key, formData[key]);
      });

      const { data } = await axios.post("/add-employee", formDataObj, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(data, "employee data");
      navigate("/admin-dashboard/employees");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Internal Server Error");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md">
      <h2 className="text-2xl font-bold mb-6">Add New Employee</h2>
      <form onSubmit={handleSubmit} action="">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* {name} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              placeholder="Enter name"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>

          {/* {email} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>

          {/* {empId} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Employee Id
            </label>
            <input
              type="text"
              name="employeeId"
              onChange={handleChange}
              placeholder="Enter EmployeeId"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>

          {/* {date fof birrth} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Date of birth
            </label>
            <input
              type="date"
              name="dob"
              onChange={handleChange}
              placeholder="DOB"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>

          {/* {gender} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Gender
            </label>
            <select
              name="gender"
              onChange={handleChange}
              className="mt-1 p-2 cursor-pointer block w-full border border-gray-500 rounded-md outline-none"
              defaultValue=""
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          {/* {merital status} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Marital status
            </label>
            <select
              defaultValue=""
              name="maritalStatus"
              onChange={handleChange}
              className="mt-1 p-2 cursor-pointer block w-full border border-gray-500 rounded-md outline-none"
            >
              <option disabled className="text-gray-200" value="">
                Select Gender
              </option>
              <option value="single">Single</option>
              <option value="married">Married</option>
            </select>
          </div>
          {/* {designation} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Designation
            </label>
            <input
              type="text"
              name="designation"
              onChange={handleChange}
              placeholder="Designation"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>

          {/* {departments} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Department
            </label>
            <select
              name="department"
              defaultValue=""
              onChange={handleChange}
              className="mt-1 p-2 cursor-pointer block w-full border border-gray-500 rounded-md outline-none"
            >
              <option disabled value="">
                Select Department
              </option>
              {departments.map((dept) => (
                <option className="cursorp" key={dept._id} value={dept._id}>
                  {dept.department}
                </option>
              ))}
            </select>
          </div>

          {/* {Salary} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Salary
            </label>
            <input
              type="text"
              name="salary"
              onChange={handleChange}
              placeholder="Salary"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>
          {/* {password} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              placeholder="password"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>

          {/* {Role} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Role
            </label>
            <select
              name="role"
              defaultValue=""
              onChange={handleChange}
              className="mt-1 p-2 cursor-pointer block w-full border border-gray-500 rounded-md outline-none"
            >
              <option disabled value="">
                Select Role
              </option>
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          {/* {upload image} */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor=""
            >
              Upload image
            </label>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              placeholder="upload image"
              className="w-full p-2 mt-1 block   rounded-md border border-gray-500 outline-none"
            />
          </div>
        </div>

        <button className="w-full cursor-pointer mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-md">
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddEmp;
