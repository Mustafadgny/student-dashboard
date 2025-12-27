function StudentItem({ student, onDelete }) {
    const isPass = student.grade >= 60;

    const statusClass = isPass ? 'student-pass' : 'student-fail';

    return (
        <li className={`student-item ${statusClass}`}>
            <span className="student-name">{student.name}</span>
            <span className="student-grade">
                {student.grade}
                { }
                <span className="student-status">
                    {isPass ? 'Pass' : 'Fail'}
                </span>
            </span>

            { }
            <button
                className="delete-btn"
                onClick={() => onDelete(student.id)}
            >
                Delete
            </button>
        </li>
    );
}

export default StudentItem;