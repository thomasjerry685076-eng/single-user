"use client"
import {useState, useEffect} from "react";
import {ToastContainer, toast} from "react-toastify";


const userPage = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("");

  const handleInputChange = (e) => {
    setUserName(e.target.value);
  }

  const handleSearch = async () => {
    if (!userName) {
      toast.error("Please enter a username");
      return;
    }
    setLoading(true);
    try {
        if (!userName) {
            toast.error("Please enter a username");
            return;
        }
      const response = await fetch(`https://api.github.com/users/${userName}`);
        if (!response.ok) {
            toast.error(`${userName} not found`);
            return;
        }
      const data = await response.json();
      setUserData(data);
    }
    catch (error) {
        toast.error(error.message);
    }
    finally {
      setLoading(false);
    }
    }

  return (
    <div className="flex flex-col items-center  bg-blue-500 h-screen  text-white gap-2">
        <ToastContainer />
      <h1 className="text-5xl font-bold mt-5 text-gray-950">Git User Page</h1>
      <p className="text-2xl font-bold text-gray-700">Search for a GitHub user</p>
      
      <input
        type="text"
        value={userName}
        onChange={handleInputChange}
        placeholder="Enter GitHub username" 

        className="border-3 border-gray-500 rounded px-4 py-2 mt-4 text-gray-100"
        />

        <button
        onClick={handleSearch}
        className="bg-gray-950 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded mt-2 cursor-pointer ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}}disabled={loading}"
        >{loading ? "Searching..." : "Search"}
        
        </button>

        {userData && (
          <div className="mt-4">

            <img src={userData.avatar_url} alt={userData.login} className="w-32 h-32 rounded-full" />
            <h2 className="text-3xl font-bold">{userData.name}</h2>
            <p className="text-xl">{userData.login}</p>
            <p className="text-lg">Followers: {userData.followers}</p>
            <p className="text-lg">Following: {userData.following}</p>
           
          </div>
        )}

    </div>
  )

}


export default userPage;