import { useEffect, useState }  from "react"; 
import { supabase  } from "../supabaseClient";

function User(){
    const [ users, setUsers ] = useState([]); 
    const [ loading, setLoading ] = useState(true); 
    const [ errorMsg, setErrorMsg ] = useState(""); 

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true); 
            setErrorMsg(""); 

           const { data, error } = await supabase
           .from("profiles")
           .select("id, full_name, phone, township, address, email, role")
           .order("created_at", { ascending: false }); 

           if(error){
            setErrorMsg(error.message); 
           }
           else{
            setUsers( data || []); 
           }
           setLoading(false); 
        };
        fetchUsers().catch((error) => {
            setErrorMsg(
                error instanceof Error ? error.message : "Unable to load users."
            );
            setLoading(false);
        }); 
    }, []); 

    if(loading) return <p>Loading users...</p>; 
    if(errorMsg) return <p>{errorMsg}</p>; 

    return(
        <div className="p-5">
            <h2 className="font-black text-button text-[2rem]">Registered Users ({users.length})</h2>
            <table className="border border-black rounded-xl mx-auto my-5  p-5 bg-button text-white ">
                <thead>
                    <tr className="border px-5 border-black">
                        <th className="text-center border border-black p-3">Full Name</th>
                        <th className="text-center border border-black p-3">Phone</th>
                        <th className="text-center border border-black p-3">Township</th>
                        <th className="text-center border border-black p-3">Address</th>
                        <th className="text-center border border-black p-3">Email</th>
                        <th className="text-center border border-black p-3">Role</th>
                    </tr>
                </thead>
                <tbody className="border border-black m-3 rounded-lg">
                    {users.map((user) => (
                        <tr key={user.id} className="border border-black">
                           <td className="border border-black text-center p-4">{user.full_name}</td>
                           <td className="border border-black text-center p-4">{user.phone}</td>
                           <td className="border border-black text-center p-4">{user.township}</td>
                           <td className="border border-black text-center p-4">{user.address}</td>
                           <td className="border border-black text-center p-4">{user.email}</td>
                           <td className="border border-black text-center p-4">{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default User