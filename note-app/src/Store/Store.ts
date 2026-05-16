/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi, historyApi, notesApi } from "../shared/api";

interface noteState {
  notes: any;
  noteBeingEdited: any;
  content: string;
  notePriority: number;
  category: string;
  filterPriority: number | "all";
  filterCategory: string;
  token: string | null;
  user: any;
  history: any;

  setToken: (token: string) => void;
  setUser: (user:any) => void;
  setContent: (content: string) => void;
  setNotePriority: (notePriority: number) => void;
  setCategory: (category: string) => void;
  setFilterPriority: (filterPriority: number | "all") => void;
  setFilterCategory: (filterCategory: string) => void;
  setNoteBeingEdited: (note: any) => void;
  cancelEdit: () => void;
  registerUser: (name: string, email: string, password: string) => Promise<void>;
  loginUser: (email: string, password: string) => Promise<void>;

  editNote: (noteId: any) => void;

  fetchNotes: () => Promise<void>
  fetchHistory: () => Promise<void>
  filteredNotes: () => any[];

  addNote: (note:any) => Promise<void>;

  deleteNote: (noteId: any) => Promise<void>;

  logout: () => void;
}

export const useNoteStore = create(
  persist<noteState>(
    (set, get) => ({
      notes: [],
      history: [],
      noteBeingEdited: {},
      content: "",
      notePriority: 0,
      category: "",
      filterPriority: "all",
      filterCategory: "all",
      token: null,
      user: null,

      setToken: (token: string | null) => set({ token }),
      setUser: (user: any) => set({ user }),
      setContent: (content) => set({ content }),
      setNotePriority: (notePriority) => set({ notePriority }),
      setCategory: (category) => set({ category }),
      setFilterPriority: (filterPriority) => set({ filterPriority }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),
      setNoteBeingEdited: (note) => set({ noteBeingEdited: note }),
      cancelEdit: () =>
        set({
          noteBeingEdited: {},
          content: "",
          notePriority: 0,
          category: "",
        }),
      filteredNotes: () => {
        const { notes, filterPriority, filterCategory } = get();

        return notes.filter((note: any) => {
          const matchesPriority =
            filterPriority === "all" || note.priority === filterPriority;
          const matchesCategory =
            filterCategory === "all" || note.category === filterCategory;

          return matchesPriority && matchesCategory;
        });
      },

      addNote: async(note) => {
        const {token, noteBeingEdited} = get();
        try {
          if(noteBeingEdited && noteBeingEdited._id){
            const res = await notesApi.updateNote(noteBeingEdited._id, note, token);
            const updatedNote = res.data.note;
            set((state) => ({
              notes: state.notes.map((n: any) => n._id === updatedNote._id ? updatedNote : n),
              noteBeingEdited: {},
              content: "",
              notePriority: 1,
              category: ""
            }))
          }else{
            const res = await notesApi.createNote(note, token);
            const created = res.data.note ? res.data.note : res.data;
            set((state) => ({
              notes: [...state.notes, created],
              content: "",
              notePriority: 1,
              category: "",
            }))
          }
        } catch (error) {
          console.error("Error adding or updating note", error)
        }
      },
     

      editNote: (noteId: any) => 
          set((state) => {
              const noteToEdit = state.notes.find(
                  (note: any) => note._id === noteId
              )
              if(noteToEdit){
                  return{
                      noteBeingEdited: noteToEdit,
                      content: noteToEdit.content || "",
                      category: noteToEdit.category || "",
                      notePriority: noteToEdit.priority ?? 1,
                  }
              }
              return {};
          }),



      deleteNote: async (noteId: any) => {
        const {token} = get();
        try {
          await notesApi.deleteNote(noteId, token);
          set((state) => ({
            notes: state.notes.filter((note: any) => note._id !== noteId)
          }))
        } catch (error) {
          console.error("Error deleting note", error)
        }
      },

      registerUser: async (name: string, email: string, password: string) => {
          await authApi.register({name, email, password})
          await get().loginUser(email, password)
      },
      
      loginUser: async (email: string, password: string) => {
          const res = await authApi.login({email, password});
          const receivedToken = res.data.token;
          // jwt format: header.payload.signature
          // first step: get the payload part
          // we have to decode it to get the user data
          // atob is used to decode base63 string to text.
          //final step: we parse the decoded token inorder to get the user data 
          const payload = JSON.parse(atob(receivedToken.split('.')[1]))
          const userData = payload.user;
          set({token: receivedToken, user: userData})
          await get().fetchNotes();
      },

      fetchNotes: async () => {
          try{
              const token = get().token;
              if(!token) return;
              const res = await notesApi.listNotes(token);
              set({notes: res.data.notes || []})
          } catch(error){
              console.error("Error while fetching notes", error);
          }
      },

      fetchHistory: async() => {
          try{
              const token = get().token;
              if(!token) return;
              const res = await historyApi.listHistory(token); 
              set({history: res.data.history || []})
          
          } catch(error){
              console.error("Error while fetching history", error);
          }
      },

      logout: () => set({
          token: null,
          user: null,
          notes: [],
          noteBeingEdited: {}, 
          content: "",
          notePriority: 1,
          category: "",
          filterPriority: "all",
          filterCategory: "all",
          history: [],
      })
    }),

    { name: "notes" },
  ),
);
