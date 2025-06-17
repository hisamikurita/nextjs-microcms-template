"use client";

import { Dialog } from "@/components/dialog";

export const SectionMv = () => {
  return (
    <div className="h-screen">
      <h2>MV</h2>
      <Dialog.Root>
        <Dialog.Open>OPEN1</Dialog.Open>
        <Dialog.Content>
          <Dialog.Title>TITLE1</Dialog.Title>
          <Dialog.Description>DESC1</Dialog.Description>
          CONTENTS1
          <Dialog.Close>CLOSE1</Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
      <Dialog.Root>
        <Dialog.Open>OPEN2</Dialog.Open>
        <Dialog.Content>
          <Dialog.Title>TITLE2</Dialog.Title>
          <Dialog.Description>DESC2</Dialog.Description>
          CONTENTS2
          <Dialog.Close>CLOSE2</Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
};
