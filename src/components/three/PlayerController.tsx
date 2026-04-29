"use client";

import { useRef, useEffect, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const MOVE_SPEED = 5;
const LOOK_SPEED = 0.002;

const PlayerController = () => {
  const { camera, gl } = useThree();
  const keys = useRef<Set<string>>(new Set());
  const euler = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
  const locked = useRef(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keys.current.add(e.key.toLowerCase());
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keys.current.delete(e.key.toLowerCase());
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!locked.current) return;
      euler.current.setFromQuaternion(camera.quaternion);
      euler.current.y -= e.movementX * LOOK_SPEED;
      euler.current.x -= e.movementY * LOOK_SPEED;
      euler.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.current.x));
      camera.quaternion.setFromEuler(euler.current);
    },
    [camera],
  );

  const handlePointerLockChange = useCallback(() => {
    locked.current = document.pointerLockElement === gl.domElement;
  }, [gl.domElement]);

  const handleClick = useCallback(() => {
    if (!locked.current) {
      gl.domElement.requestPointerLock();
    }
  }, [gl.domElement]);

  useEffect(() => {
    const el = gl.domElement;
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("pointerlockchange", handlePointerLockChange);
    el.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("pointerlockchange", handlePointerLockChange);
      el.removeEventListener("click", handleClick);
    };
  }, [gl.domElement, handleKeyDown, handleKeyUp, handleMouseMove, handlePointerLockChange, handleClick]);

  useFrame((_, delta) => {
    const direction = new THREE.Vector3();
    const forward = new THREE.Vector3();
    const right = new THREE.Vector3();

    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    right.crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    if (keys.current.has("w") || keys.current.has("arrowup")) direction.add(forward);
    if (keys.current.has("s") || keys.current.has("arrowdown")) direction.sub(forward);
    if (keys.current.has("d") || keys.current.has("arrowright")) direction.add(right);
    if (keys.current.has("a") || keys.current.has("arrowleft")) direction.sub(right);

    if (direction.length() > 0) {
      direction.normalize();
      camera.position.addScaledVector(direction, MOVE_SPEED * delta);
    }
  });

  return null;
};

export default PlayerController;
