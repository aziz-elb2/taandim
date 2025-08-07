

import api from "./api";


// Structure  : 
// {
//     "id":1,
//     "icon":"😊",
//     "title":"Relax",
//     "description":"Take a moment to relax and clear your mind.",
//     "duration":10,
//     "reps":0,
//     "type":"duration"
// }

export let  nullActivity = {
      
      icon: "",
      title: "",
      description: "",
      duration: 0,
      reps: 0,
      isTime: false,
      isArchived: false
}


export const getActivities = async () =>{
    const response = await api.get("/activity");
    return response.data;
}

export const addActivity = async (activity) => {
    const { data } = api.post("/activity",activity);
    return data;
}

export const deleteActivity = async (activityID) => {
    await api.delete(`/activity/${activityID}`);
}

export const updateActivity = async (updatedActivity) => {
    const { data } = api.put(`/activity/${updatedActivity.id}`,updatedActivity);
    return data;
}