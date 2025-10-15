
export interface DraggableVariable {
  id: string;
  name: string;
  correctCategory: string;
}

export interface DropCategory {
  id: string;
  name: string;
  variables: DraggableVariable[];
}
