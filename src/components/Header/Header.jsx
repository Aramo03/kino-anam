import React, { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { Link, useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  styled,
  Avatar,
  Typography,
  Button,
  TextField,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useSelector, useDispatch } from "react-redux";
import {
  selectIsAuthenticated,
  selectCurrentUser,
  logoutUser,
} from "../../redux/slices/authSlice";
import "./header.css";

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "space-between",
}));

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Получаем данные из Redux
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentUser = useSelector(selectCurrentUser);

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  const handlePersonClick = () => {
    handleDrawerOpen();
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    handleDrawerClose();
    navigate("/");
  };

  const navigateToPage = (path) => {
    navigate(path);
    handleDrawerClose();
  };

  return (
    <header
      className="header"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div className="logo">
        <span className="span a">A</span>
        <span className="span m">M</span>
        <span className="span a2">A</span>
        <span className="span n">N</span>
      </div>
      <nav
        className="nav"
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <Link className="nav_item" to="/">
          Home
        </Link>
        <Link className="nav_item" to="/category">
          Category
        </Link>
        <Link className="nav_item" to="/community">
          Community
        </Link>
        <Link className="nav_item" to="/cinema">
          Cinema
        </Link>
      </nav>
      <div className="icons">
        <div className="search">
          <label htmlFor="outlined-basic">
            <SearchIcon style={{ color: "white", cursor: "pointer" }} />
          </label>
          <TextField
            id="outlined-basic"
            className="search_input"
            color="secondary"
            placeholder="Search..."
            label="Tap to Search"
            variant="standard"
          />
        </div>
        <div
          className="person"
          onClick={handlePersonClick}
          style={{ cursor: "pointer" }}
        >
          {isAuthenticated ? (
            <Avatar sx={{ width: 30, height: 30, bgcolor: "primary.main" }}>
              {currentUser?.name ? currentUser.name.charAt(0) : "U"}
            </Avatar>
          ) : (
            <PersonIcon />
          )}
        </div>

      </div>

      {/* User Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={handleDrawerClose}>
        <Box sx={{ width: 250 }}>
          <DrawerHeader>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {isAuthenticated && currentUser ? (
                <Avatar sx={{ mr: 1, bgcolor: "primary.main" }}>
                  {currentUser.name ? currentUser.name.charAt(0) : "U"}
                </Avatar>
              ) : (
                <PersonIcon sx={{ mr: 1 }} />
              )}
              <Box>
                {isAuthenticated && currentUser ? (
                  <Typography variant="subtitle1">
                    {currentUser.name || currentUser.email}
                  </Typography>
                ) : (
                  "Меню пользователя"
                )}
              </Box>
            </Box>
            <IconButton onClick={handleDrawerClose}>
              <ChevronLeftIcon />
            </IconButton>
          </DrawerHeader>
          <Divider />

          {isAuthenticated ? (
            // Для авторизованных пользователей
            <List>
              <ListItem disablePadding>
                <ListItemButton
                  component={Link}
                  to="/profile"
                  onClick={handleDrawerClose}
                >
                  <ListItemIcon>
                    <AccountCircleIcon />
                  </ListItemIcon>
                  <ListItemText primary="Мой профиль" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton
                  component={Link}
                  to="/settings"
                  onClick={handleDrawerClose}
                >
                  <ListItemIcon>
                    <SettingsIcon />
                  </ListItemIcon>
                  <ListItemText primary="Настройки" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={handleLogout}>
                  <ListItemIcon>
                    <LogoutIcon />
                  </ListItemIcon>
                  <ListItemText primary="Выйти" />
                </ListItemButton>
              </ListItem>
            </List>
          ) : (
            // Для неавторизованных пользователей
            <Box sx={{ p: 2 }}>
              <Typography variant="subtitle1" sx={{ mb: 2 }}>
                Войдите или зарегистрируйтесь, чтобы получить полный доступ
              </Typography>
              <Button
                fullWidth
                variant="contained"
                startIcon={<LoginIcon />}
                sx={{ mb: 2 }}
                onClick={() => navigateToPage("/login")}
              >
                Войти
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<PersonAddIcon />}
                onClick={() => navigateToPage("/register")}
              >
                Регистрация
              </Button>

              <Divider sx={{ my: 2 }} />

              <List>
                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    to="/community"
                    onClick={handleDrawerClose}
                  >
                    <ListItemText primary="Сообщество" />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    to="/help"
                    onClick={handleDrawerClose}
                  >
                    <ListItemText primary="Помощь" />
                  </ListItemButton>
                </ListItem>
              </List>
            </Box>
          )}
        </Box>
      </Drawer>
    </header>
  );
}
