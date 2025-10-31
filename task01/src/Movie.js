export default function Movies({ title, onTitleChange, onRemove,edit }) 
{
  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
      />
      <button onClick={onRemove}>Remove</button>
      <button onClick ={edit}>Edit</button>
    </div>
  );
}
