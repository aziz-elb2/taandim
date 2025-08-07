import InventoryIcon from "@mui/icons-material/Inventory";
import { useEffect, useState } from "react";
import {
  getActivities,
  addActivity,
  deleteActivity,
  updateActivity,
} from "../../services/activity";
import {
  getReports,
  addReport,
  updateReport,
  deleteReport,
} from "../../services/reports";

import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";

import HomeSkeleton from "./HomeSkeleton";
import { AddUpdateDialog, DeleteDialog } from "./HomeDialogs";
import ActivityCard from "./ActivityCard";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";

const Home = () => {
  const [activities, setActivities] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // dialog of add And Update
  const [activity, setActivity] = useState({
    icon: "",
    title: "",
    description: "",
    duration: undefined,
    reps: undefined,
    isTime: false,
    isArchived: false,
  });

  const [open, setOpen] = useState(false);
  const [isAdd, setIsAdd] = useState(true);
  const handleOpen = () => {
    setIsAdd(true);
    resetActivity();
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (isAdd) {
        const newActivity = await addActivity(activity);
        setActivities([...activities, newActivity]);
        resetActivity();
      } else {
        const updatedActivity = await updateActivity(activity);
        const updatedActivities = activities.map((act) =>
          act.id === updatedActivity.id ? updatedActivity : act
        );
        setActivities(updatedActivities);
      }
      handleClose();
    } catch (error) {
      console.log(error);
    }
  };

  const resetActivity = () => {
    setActivity({
      icon: "",
      title: "",
      description: "",
      duration: undefined,
      reps: undefined,
      isTime: false,
      isArchived: false,
    });
  };

  const modifyActivity = (newActivity) => {
    setActivity(newActivity);
  };

  //--- Dialog of remove
  const [openRemove, setOpenRemove] = useState(false);
  const [activityToDelete, setActivityToDelete] = useState(null);

  const handleOpenRemove = (activity) => {
    setActivityToDelete(activity);
    setOpenRemove(true);
  };

  const handleCloseRemove = () => {
    setOpenRemove(false);
    setActivityToDelete(null);
  };

  const handleRemoveActivity = async () => {
    if (!activityToDelete) return;

    try {
      await deleteActivity(activityToDelete.id);
      const newActivities = activities.filter(
        (activity) => activity.id !== activityToDelete.id
      );
      setActivities(newActivities);
      handleCloseRemove();
    } catch (error) {
      console.log(error);
    }
  };

  // ---Fetching data

  useEffect(() => {
    fetchActivities();
    fetchReports();
  }, []);

  const fetchActivities = async () => {
    try {
      const data = await getActivities();
      // const notArchivedData = data.filter((activity) => !activity.isArchived);
      setActivities(data);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  // Archive

  const [archiveOpen, setArchiveOpen] = useState(false);

  const handleArchiveActivity = async (activity, archive) => {
    if (archive) {
      activity.isArchived = true;
    } else {
      activity.isArchived = false;
    }

    try {
      const data = await updateActivity(activity);
      const UpdatedActivities = activities.map((oldActivity) =>
        oldActivity.id == data.id ? data : oldActivity
      );
      setActivities(UpdatedActivities);
    } catch (error) {
      console.log(error);
    }
  };

  // Repetitions
  const [reports, setReports] = useState([]);

  const fetchReports = async () => {
    try {
      const data = await getReports(1); // Assuming user ID is 1
      setReports(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getActivityRepetitionCount = (activityId) => {
    const today = new Date().toISOString().split("T")[0];
    const todayReports = reports.filter(
      (report) => report.idActivity === activityId && report.date === today
    );
    return todayReports.reduce((sum, report) => sum + report.repeated, 0);
  };

  const handleAddRemoveRepetition = async (activity, isAdd) => {
    let newRepetition;
    try {
      if (isAdd) {
        newRepetition = {
          idActivity: activity.id,
          idUser: 1,
          date: new Date().toISOString().split("T")[0],
          repeated: 1,
        };
      } else {
        newRepetition = {
          idActivity: activity.id,
          idUser: 1,
          date: new Date().toISOString().split("T")[0],
          repeated: -1,
        };
      }
      const data = await addReport(newRepetition);
      // Refresh reports to update the repetition count
      fetchReports();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container className="py-8">
      <h4 className="text-center font-bold text-gray-600">Activities</h4>
      <div className="flex justify-end">
        <Chip
          label="Archive"
          icon={<InventoryIcon fontSize="small" />}
          onClick={() => setArchiveOpen((old) => !old)}
        />
      </div>
      {error && <p className="text-red-700">{error}</p>}
      {loading && <HomeSkeleton />}
      {activities &&
        archiveOpen &&
        activities
          .filter((activity) => activity.isArchived)
          .map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              repetitionCount={getActivityRepetitionCount(activity.id)}
              onUpdate={(activity) => {
                setActivity(activity);
                setIsAdd(false);
                setOpen(true);
              }}
              onArchive={handleArchiveActivity}
              onRemove={handleOpenRemove}
              onAddRemoveRepetition={handleAddRemoveRepetition}
            />
          ))}

      {activities &&
        activities
          .filter((activity) => !activity.isArchived)
          .map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              repetitionCount={getActivityRepetitionCount(activity.id)}
              onUpdate={(activity) => {
                setActivity(activity);
                setIsAdd(false);
                setOpen(true);
              }}
              onArchive={handleArchiveActivity}
              onRemove={handleOpenRemove}
              onAddRemoveRepetition={handleAddRemoveRepetition}
            />
          ))}

      {/* FabIcons && and Add Dialog */}
      <Fab
        sx={{
          position: "fixed",
          bottom: 70, // Position above the navigation
          right: 20, // Right corner
          zIndex: 1000,
        }}
        size="medium"
        color="primary"
        aria-label="add"
        onClick={handleOpen}
      >
        <AddIcon />
      </Fab>

      {/* Dialogs */}
      <AddUpdateDialog
        activity={activity}
        open={open}
        handleClose={handleClose}
        handleSubmit={handleSubmit}
        modifyActivity={modifyActivity}
        isAdd={isAdd}
      />
      <DeleteDialog
        activity={activityToDelete}
        open={openRemove}
        handleClose={handleCloseRemove}
        handleConfirm={handleRemoveActivity}
      />
    </Container>
  );
};

export default Home;
