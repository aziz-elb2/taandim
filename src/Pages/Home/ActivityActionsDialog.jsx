import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import SettingsIcon from "@mui/icons-material/Settings";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";

const ActivityActionsDialog = ({
  activity,
  open,
  onClose,
  onUpdate,
  onArchive,
  onRemove,
}) => {
  const handleUpdate = () => {
    onUpdate(activity);
    onClose();
  };

  const handleArchive = () => {
    onArchive(activity, true);
    onClose();
  };

  const handleUnArchive = () => {
    onArchive(activity, false);
    onClose();
  };

  const handleRemove = () => {
    onRemove(activity);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Avatar className="bg-green-200 border border-green-800">
            {activity?.icon}
          </Avatar>
          <Typography variant="h6">{activity?.title}</Typography>
        </div>
        <Typography variant="body2" color="text.secondary">
          Choose an action for this activity
        </Typography>
      </DialogTitle>
      <DialogContent>
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={handleUpdate}>
              <ListItemIcon>
                <SettingsIcon className="text-blue-600" />
              </ListItemIcon>
              <ListItemText
                primary="Update Activity"
                secondary="Edit the activity details"
              />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            {!activity.isArchived ? (
              <ListItemButton onClick={handleArchive}>
                <ListItemIcon>
                  <VisibilityOffIcon className="text-orange-600" />
                </ListItemIcon>
                <ListItemText
                  primary="Archive Activity"
                  secondary="Move to archived activities"
                />
              </ListItemButton>
            ) : (
              <ListItemButton onClick={handleUnArchive}>
                <ListItemIcon>
                  <VisibilityIcon className="text-green-600" />
                </ListItemIcon>
                <ListItemText
                  primary="Un-Archive Activity"
                  secondary="Move to un-archived activities"
                />
              </ListItemButton>
            )}
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton onClick={handleRemove}>
              <ListItemIcon>
                <DeleteIcon className="text-red-600" />
              </ListItemIcon>
              <ListItemText
                primary="Remove Activity"
                secondary="Permanently delete this activity"
              />
            </ListItemButton>
          </ListItem>
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ActivityActionsDialog;
