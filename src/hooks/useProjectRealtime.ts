import { Client } from "@stomp/stompjs";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import SockJS from "sockjs-client";

import {
  projectDeliverablesQueryKey,
  projectMilestoneQueryKey,
} from "@/hooks/useProjectWorkspace";
import { myProjectsQueryKey } from "@/hooks/useMyProjects";

const getSocketUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL as string;

  return apiUrl.replace(/\/api\/?$/, "") + "/ws";
};

export const useProjectRealtime = (projectId?: number) => {
  const queryClient = useQueryClient();
  const stompRef = useRef<Client | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!projectId || !token) return;

    const invalidateProject = () => {
      queryClient.invalidateQueries({
        queryKey: projectMilestoneQueryKey(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: projectDeliverablesQueryKey(projectId),
      });
      queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
    };

    const stomp = new Client({
      webSocketFactory: () => new SockJS(getSocketUrl()),
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,
      onConnect: () => {
        stomp.subscribe(`/topic/projects/${projectId}`, invalidateProject);
        stomp.subscribe(
          `/topic/projects/${projectId}/milestone`,
          invalidateProject,
        );
      },
    });

    stomp.activate();
    stompRef.current = stomp;

    return () => {
      void stomp.deactivate();
      stompRef.current = null;
    };
  }, [projectId, queryClient]);
};
