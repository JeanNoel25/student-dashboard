export default function About() {
  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">About This Project</h2>
      <p className="text-gray-700 mb-2">
        This Student Dashboard project allows users to:
      </p>
      <ul className="list-disc list-inside text-gray-700 space-y-1">
        <li>Add students via a form</li>
        <li>View a list of students</li>
        <li>Edit or delete student records</li>
        <li>Persist data to LocalStorage</li>
        <li>Fetch vacation destinations using Axios</li>
        <li>Navigate between pages using React Router</li>
        <li>Validate form inputs</li>
        <li>Styled using Tailwind CSS</li>
      </ul>
      <p className="mt-4 text-gray-700">
        This project is a practical demo for managing student records and practicing React concepts including state management, routing, form handling, validation, and API integration.
      </p>
    </div>
  );
}
