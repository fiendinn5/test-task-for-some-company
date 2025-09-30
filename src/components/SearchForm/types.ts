export interface ISearchFormState {
  error: boolean;
  loading: boolean;
}

export interface ISearchFormProps {
  state?: ISearchFormState;
  placeholder?: string;
}

export interface ISearchFormEmits {
  search: [query: string];
}
