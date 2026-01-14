import TaskItem from './TaskItem';

const TaskList = ({ tasks }) => {
    if (tasks.length === 0) {
        return (
            <div className="alert alert-info">
                Справ не знайдено
            </div>
        );
    }

    return (
        <div className="row">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
};

export default TaskList;
