import React from "react";
import { Avatar, Badge, Stack } from "@mui/material";

export default function AvatarBadge() {
  return (
    <Stack direction="row" spacing={4}>
      <Badge badgeContent={3} color="primary">
        <Avatar alt="User 1" src="https://via.placeholder.com/150" />
      </Badge>

      <Badge badgeContent={7} color="secondary">
        <Avatar alt="User 2" src="https://via.placeholder.com/150" />
      </Badge>
    </Stack>
  );
}
