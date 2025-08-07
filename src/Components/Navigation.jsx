import { useState } from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";

import RestoreIcon from "@mui/icons-material/Restore";

import { useNavigate } from "react-router-dom";
// Icons
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import InsertChartRoundedIcon from "@mui/icons-material/InsertChartRounded";

const Navigation = () => {
  const navigate = useNavigate();
  const [value, setValue] = useState("recents");

  const handleChange = (event, newValue) => {
    setValue(newValue);
    navigate(newValue);
  };

  return (
    <BottomNavigation value={value} onChange={handleChange}>
      <BottomNavigationAction
        label="Home"
        value="/"
        icon={<HomeRoundedIcon />}
      />
      <BottomNavigationAction
        label="Reports"
        value="Reports"
        icon={<InsertChartRoundedIcon />}
      />
      <BottomNavigationAction
        label="Settings"
        value="Settings"
        icon={<SettingsRoundedIcon />}
      />
    </BottomNavigation>
  );
};

export default Navigation;
