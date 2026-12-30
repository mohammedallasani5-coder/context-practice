import React from 'react'

const Cardcontent = () => {
  return (
              <CardContent>
          <Grid container alignItems="center">
            <Grid
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
              size="grow"
            >
              <IconButton
                className="IconButton"
                aria-label="delete"
                sx={{
                  color: "red",
                  background: "white",
                  border: "1px solid #8bc34a",
                }}
              >
                <DeleteIcon />
              </IconButton>

              <IconButton
                className="IconButton"
                sx={{
                  color: "green",
                  background: "white",
                  border: "1px solid #8bc34a",
                }}
              >
                <DriveFileRenameOutlineIcon />
              </IconButton>

              <IconButton
                className="IconButton"
                sx={{
                  color: "green",
                  background: "white",
                  border: "1px solid #8bc34a",
                }}
              >
                {" "}
                <CheckCircleIcon />
              </IconButton>
            </Grid>

            <Grid size={8}>
              <Typography variant="h5" textAlign="right">
                المهمة الأولى
              </Typography>
              <Typography variant="h7" sx={{ textAlign: "right" }}>
                التفاصيل الخاصة بالمهمة الأولى
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
  )
}

export default Cardcontent