from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.roles import UserRole


class RegisterRequest(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=1, max_length=120)
    password: str = Field(min_length=12, max_length=128)


class DoctorRegisterRequest(RegisterRequest):
    doctor_id: str = Field(min_length=1, max_length=64)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: EmailStr
    doctor_id: str | None = None
    full_name: str
    role: UserRole


class UpdateRoleRequest(BaseModel):
    role: UserRole