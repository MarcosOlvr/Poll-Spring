import { Avatar, Backdrop, Box, Button, CircularProgress, Container, CssBaseline, Grid, TextField, ThemeProvider, Typography, Link } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTheme } from "@mui/material/styles";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useSnackbar } from "notistack";
import { saveToken } from "../../../utility/common";
import { signup } from "../../../services/auth/auth";

const defaultTheme = createTheme();

const Signup = () => {
    const { enqueueSnackbar } = useSnackbar();
    const[formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: ''
    });
    
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await signup(formData);
            if (response.status === 201) {
                const responseData = response.data;
                saveToken(responseData.jwtToken);
                navigate("/dashboard");
                enqueueSnackbar(`Bem vindo ${responseData.name}`, { variant: 'success', autoHideDuration: 5000 });
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                enqueueSnackbar("Usuário já existe!", { variant: "error", autoHideDuration: 5000 });
            } else {
                enqueueSnackbar("O cadastro falhou!", { variant: "error", autoHideDuration: 5000 });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <ThemeProvider theme={defaultTheme}>
                <Container component="main" maxWidth="xs">
                    <CssBaseline />
                    <Box sx={{ marginTop: 8, display: "flex", flexDirection: "column", alignItems: "center"}}>
                        <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
                            <LockOutlinedIcon />
                        </Avatar>

                        <Typography component="h1" variant="h5">
                            Registrar
                        </Typography>
                        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 3 }}>
                            <Grid container spacing={2}>
                                <Grid size={{ xs:12, sm:6 }}>
                                    <TextField 
                                        autoComplete="given-name" 
                                        name="firstName"
                                        required
                                        fullWidth
                                        id="firstName"
                                        label="Primeiro Nome"
                                        autoFocus
                                        value={formData.firstName}
                                        onChange={handleInputChange} 
                                    />
                                </Grid>
                                <Grid size={{ xs:12, sm:6 }}>
                                    <TextField 
                                        required
                                        fullWidth
                                        label="Sobrenome"
                                        name="lastName"
                                        id="lastName"
                                        autoComplete="family-name"
                                        value={formData.lastName}
                                        onChange={handleInputChange} 
                                    />
                                </Grid>
                                <Grid size={{ xs:12}}>
                                    <TextField 
                                        required
                                        fullWidth
                                        id="email"
                                        name="email"
                                        label="Endereço de Email"
                                        autoComplete="email" 
                                        value={formData.email}
                                        onChange={handleInputChange} 
                                    />
                                </Grid>
                                <Grid size={{ xs:12 }}>
                                    <TextField 
                                        required
                                        fullWidth
                                        id="password"
                                        name="password"
                                        type="password"
                                        label="Senha"
                                        autoComplete="new-password" 
                                        value={formData.password}
                                        onChange={handleInputChange} 
                                    />
                                </Grid>
                            </Grid>
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2 }}
                                disabled={!formData.email || !formData.firstName || !formData.lastName || !formData.password}
                            >
                                {loading ? <CircularProgress color="success" size={24} /> : "Cadastrar"} 
                            </Button>
                            <Grid container style={{ justifyContent: "flex-end "}}>
                                <Grid>
                                    <Link variant="body2" onClick={() => navigate("/login")}>
                                        Já possui uma conta? Entre!
                                    </Link>
                                </Grid>
                            </Grid>
                        </Box>
                    </Box>
                </Container>
            </ThemeProvider>
            <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1}} open={loading}>
                <CircularProgress color="success" />
            </Backdrop>
        </>
    )
};

export default Signup;