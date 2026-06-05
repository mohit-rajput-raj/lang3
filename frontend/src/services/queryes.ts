"use client";
import { useQuery } from "@tanstack/react-query";
import { axiosApi, pythonApi } from "@/lib/axios";

// ─── Express Backend Queries ─────────────────────────────

export const getTest = () => {
  return useQuery({
    queryKey: ["test"],
    queryFn: () => axiosApi.get("/"),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    retry: 1,
  });
};

export const getExpressUsers = () => {
  return useQuery({
    queryKey: ["expressUsers"],
    queryFn: () => axiosApi.get("/users"),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};

export const getExpressProducts = () => {
  return useQuery({
    queryKey: ["expressProducts"],
    queryFn: () => axiosApi.get("/products"),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};

// ─── Python FastAPI Backend Queries ──────────────────────

export const getPythonTest = () => {
  return useQuery({
    queryKey: ["getPythonTest"],
    queryFn: () => pythonApi.get("/"),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    retry: 1,
  });
};

export const getPythonBooks = () => {
  return useQuery({
    queryKey: ["pythonBooks"],
    queryFn: () => axiosApi.get("/books"),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};

export const getPythonTasks = () => {
  return useQuery({
    queryKey: ["pythonTasks"],
    queryFn: () => pythonApi.get("/tasks"),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};
