
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";


import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";





export const AddUpdateDialog = ({
  activity,
  modifyActivity,
  handleSubmit,
  open,
  handleClose,
  isAdd,
}) => {
  return (
    <>
      {/* //Dialog Add */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle className="text-center">
          {isAdd ? "Add" : "Update"} Activity
        </DialogTitle>
        <DialogContent className="pb-0 pt-2.5">
          <form
            onSubmit={handleSubmit}
            autoComplete="off"
            noValidate
            className="space-y-3"
          >
            <Box className="flex gap-1">
              <TextField
                className="w-14 flex-none"
                value={activity.icon}
                onChange={(e) =>
                  modifyActivity({
                    ...activity,
                    icon: e.target.value,
                  })
                }
                type="text"
                // label="Icon"
                placeholder="😊"
                required
              />
              <TextField
                className="flex-1"
                value={activity.title}
                onChange={(e) =>
                  modifyActivity({
                    ...activity,
                    title: e.target.value,
                  })
                }
                fullWidth
                type="text"
                label="title"
                required
              />
            </Box>

            <TextField
              value={activity.description}
              onChange={(e) =>
                modifyActivity({
                  ...activity,
                  description: e.target.value,
                })
              }
              multiline
              rows={3}
              fullWidth
              label="description"
              required
            />
            <Box className="flex flex-row gap-2">
              {activity.isTime ? (
                <TextField
                  value={activity.duration}
                  onChange={(e) =>
                    modifyActivity({
                      ...activity,
                      duration: parseInt(e.target.value) || 0,
                    })
                  }
                  type="number"
                  label="duration (min)"
                  placeholder="10"
                  required
                />
              ) : (
                <TextField
                  value={activity.reps}
                  onChange={(e) =>
                    modifyActivity({
                      ...activity,
                      reps: parseInt(e.target.value) || 0,
                    })
                  }
                  type="number"
                  label="reps"
                  placeholder="100"
                  required
                />
              )}

              <FormControlLabel
                control={
                  <Switch
                    checked={activity.isTime}
                    onChange={(e) =>
                      modifyActivity({
                        ...activity,
                        isTime: e.target.checked,
                      })
                    }
                  />
                }
                label="Time"
              />
            </Box>

            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button type="submit">{isAdd ? "Add" : "Update"}</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export const DeleteDialog = ({
  activity,
  open,
  handleClose,
  handleConfirm,
}) => {
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">Delete Activity</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          <Typography variant="body">
            Are you sure you want to delete :
          </Typography>
          <Typography variant="h6" color="primary">
            {activity?.title || "this activity"}
          </Typography>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleConfirm} autoFocus>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};
