import { TextField, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const Input = ({ name, type, handleChange, handleShowPassword }) => {
    return (
        <TextField
            name={name}
            type={type}
            required
            size="small"
            fullWidth
            onChange={handleChange}
            InputProps={(name === 'password' || name === 'confirmPassword') ?
            {
                endAdornment: (
                    <InputAdornment position="end">
                        <IconButton onClick={handleShowPassword}>
                            {type === 'password' ? <Visibility /> : <VisibilityOff />}
                        </IconButton>
                    </InputAdornment>
                )
            }
            : null
            }
        />
    )
};

export default Input;