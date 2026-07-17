import { Client } from "@stomp/stompjs";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import SockJS from "sockjs-client";

import {
  projectDeliverablesQueryKey,
  projectDetailQueryKey,
  projectMilestoneQueryKey,
} from "@/hooks/useProjectWorkspace";
import { myDisputesQueryKey } from "@/hooks/useDisputes";
import { myProjectsQueryKey } from "@/hooks/useMyProjects";
import { getWebSocketUrl } from "@/configs/getWebSocketUrl";
import { getAccessToken } from "@/utils/authSession";

const getSocketUrl = () => {
  return getWebSocketUrl();
};

export const useProjectRealtime = (projectId?: number) => {
  const queryClient = useQueryClient();
  const stompRef = useRef<Client | null>(null);

  useEffect(() => {
    const token = getAccessToken();

    if (!projectId || !token) return;

    const invalidateProject = () => {
      queryClient.invalidateQueries({
        queryKey: projectDetailQueryKey(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: projectMilestoneQueryKey(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: projectDeliverablesQueryKey(projectId),
      });
      queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
      queryClient.invalidateQueries({ queryKey: myDisputesQueryKey });
    };

    const stomp = new Client({
      webSocketFactory: () => new SockJS(getSocketUrl()),
      connectHeaders: {
        Authorization: token ? `Bearer ${token}` : "",
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        stomp.subscribe(`/topic/projects/${projectId}`, invalidateProject);
        stomp.subscribe(
          `/topic/projects/${projectId}/milestone`,
          invalidateProject,
        );
      },
      onStompError: (frame) => {
        console.error("STOMP error:", frame);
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
