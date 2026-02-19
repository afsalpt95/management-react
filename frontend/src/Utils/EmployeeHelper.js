import { toast } from "sonner";
import axios from "../services/axios";

  
   export  const fetchDepartment = async () => {
      try {
        const { data } = await axios.get("/departments");
        return data;
      
      } catch (err) {
        toast.error(err?.response?.data?.message || "Netwrok Error");
      } 
    };
