export function ColorVariantRenderer(props: any){
    return props.value ? <span style={{ color: `${props.value > 5 ? 'green' : 'red'}` }}>{props.value}</span> : null
  };
  