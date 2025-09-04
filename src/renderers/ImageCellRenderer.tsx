export function ImageCellRenderer(props: any) {
  return (
    props.value ? <img
      src={props.value}
      alt="image"
      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
    /> : null
  );
};
  