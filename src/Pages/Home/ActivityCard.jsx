import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import ReplayCircleFilledRoundedIcon from "@mui/icons-material/ReplayCircleFilledRounded";
import Box from "@mui/material/Box";
import ActivityActionsDialog from "./ActivityActionsDialog";
import { useState } from "react";
import Button from "@mui/material/Button";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import TagIcon from "@mui/icons-material/Tag";
import Chip from "@mui/material/Chip";

const ActivityCard = ({
  activity,
  repetitionCount = 0,
  onUpdate,
  onArchive,
  onRemove,
  onAddRemoveRepetition,
}) => {
  const [openActionsDialog, setOpenActionsDialog] = useState(false);

  const handleOpenActions = () => {
    setOpenActionsDialog(true);
  };

  const handleCloseActions = () => {
    setOpenActionsDialog(false);
  };
  return (
    <Card className="mt-3">
      <CardHeader
        avatar={
          <Avatar className="bg-green-200 border border-green-800">
            {activity.icon}
          </Avatar>
        }
        title={activity.title}
        action={
          <IconButton aria-label="more" onClick={handleOpenActions}>
            <MoreHorizIcon />
          </IconButton>
        }
      />
      <ActivityActionsDialog
        activity={activity}
        open={openActionsDialog}
        onClose={handleCloseActions}
        onUpdate={onUpdate}
        onArchive={onArchive}
        onRemove={onRemove}
      />

      <CardContent>
        <Typography variant="body2">{activity.description}</Typography>
      </CardContent>
      <CardActions className="flex flex-row justify-between">
        <Box>
          {activity.isTime ? (
            <Chip
              label={`${activity.duration} min`}
              color="secondary"
              icon={<AccessTimeFilledIcon fontSize="small" />}
            />
          ) : (
            <Chip
              label={`${activity.reps} rep`}
              color="primary"
              icon={<TagIcon fontSize="small" />}
            />
          )}
          <Chip label={`x ${repetitionCount}`} color="success" />
        </Box>
        <Box>
          <IconButton
            aria-label="remove"
            color="error"
            onClick={() => onAddRemoveRepetition(activity, false)}
          >
            <RemoveCircleIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="add"
            color="primary"
            onClick={() => onAddRemoveRepetition(activity, true)}
          >
            <AddCircleIcon fontSize="large" />
          </IconButton>
        </Box>
      </CardActions>
    </Card>
  );
};

export default ActivityCard;
