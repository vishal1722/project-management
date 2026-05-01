export default UserRolesEnum = {
    Admin : "admin",
    PROJECT_ADMIN : "project_admin",
    MEMBER : "member"

}

export const AvailabelUserRole = object.values(UserRolesEnum);

export const TaskStatusEnum = {
    TODO : "todo",
    IN_PROGRESS : "in_progress",
    DONE : "done"
}

export const AvailabelTaskStatues = Object.values(TaskStatusEnum);