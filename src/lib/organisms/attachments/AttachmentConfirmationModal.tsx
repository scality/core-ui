import { ComponentType, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Icon, Modal, SecondaryText } from '../..';
import { Column, Table } from '../../components/tablev2/Tablev2.component';
import { Box, Button } from '../../next';
import { AttachmentAction, AttachmentOperation } from './AttachmentTypes';

type AttachmentStatus = 'Waiting for confirmation' | 'Error' | 'Success';

type FlatAttachmentOperation<ENTITY_TYPE, ENTITY> = {
  action: AttachmentAction;
  type: ENTITY_TYPE;
  entityName: string;
  id: string;
  completeEntity?: ENTITY;
};

//The entity is the "thing" you want to attach to the resource, sorry about the naming :(
export function AttachmentConfirmationModal<
  ENTITY_TYPE,
  RESOURCE_TYPE,
  ENTITY extends Record<string, unknown> = Record<string, unknown>,
>({
  attachmentOperations,
  applyAttachmentOperation,
  resourceType,
  resourceName,
  redirectUrl,
  EntityIcon,
  cancelButtonDisabled,
  onCancel,
  onExit,
}: {
  attachmentOperations: AttachmentOperation<ENTITY_TYPE, ENTITY>[];
  /** Reject the promise to mark the row `Error`; a resolved promise marks it `Success`. */
  applyAttachmentOperation: (
    operation: FlatAttachmentOperation<ENTITY_TYPE, ENTITY>,
  ) => Promise<unknown>;
  resourceName: string;
  resourceType: RESOURCE_TYPE;
  redirectUrl: string;
  EntityIcon: ComponentType<
    React.PropsWithChildren<{ type: ENTITY_TYPE | RESOURCE_TYPE }>
  >;
  cancelButtonDisabled?: boolean;
  onCancel?: () => void;
  onExit?: (
    successfullOperations: AttachmentOperation<ENTITY_TYPE, ENTITY>[],
    failedOperations: AttachmentOperation<ENTITY_TYPE, ENTITY>[],
  ) => void;
}) {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const [attachmentOperationsStatuses, setAttachmentOperationsStatuses] =
    useState<Record<string, AttachmentStatus>>({});

  const operationIdsInFlight = useRef(new Set<string>());

  const setOperationStatus = (id: string, status: AttachmentStatus) =>
    setAttachmentOperationsStatuses((statuses) => ({
      ...statuses,
      [id]: status,
    }));

  const attachmentOperationsFlat: FlatAttachmentOperation<
    ENTITY_TYPE,
    ENTITY
  >[] = attachmentOperations.map(
    (attachmentOperation: AttachmentOperation<ENTITY_TYPE, ENTITY>) => {
      return {
        action: attachmentOperation.action,
        type: attachmentOperation.entity.type,
        entityName: attachmentOperation.entity.name,
        id: attachmentOperation.entity.id,
        completeEntity: attachmentOperation.entity.completeEntity,
      };
    },
  );

  const attach = () => {
    attachmentOperationsFlat.forEach((attachmentOperationFlat) => {
      const { id } = attachmentOperationFlat;
      if (
        !operationIdsInFlight.current.has(id) &&
        attachmentOperationsStatuses[id] !== 'Success'
      ) {
        operationIdsInFlight.current.add(id);
        setOperationStatus(id, 'Waiting for confirmation');
        // A function that throws before returning its promise must still end on an Error row.
        Promise.resolve()
          .then(() => applyAttachmentOperation(attachmentOperationFlat))
          .then(
            () => setOperationStatus(id, 'Success'),
            () => setOperationStatus(id, 'Error'),
          )
          .finally(() => operationIdsInFlight.current.delete(id));
      }
    });
  };
  const isAttachNotDone = attachmentOperationsFlat.find(
    (attachmentOperation) =>
      !attachmentOperationsStatuses[attachmentOperation.id],
  );
  const handleExit = () => {
    if (onExit) {
      const successfulOperations = Object.entries(attachmentOperationsStatuses)
        .filter(([_, status]) => status === 'Success')
        .flatMap(([operationId]) => {
          const op = attachmentOperations.find(
            (op) => op.entity.id === operationId,
          );
          if (op) return [op];
          return [];
        });
      const failedOperations = Object.entries(attachmentOperationsStatuses)
        .filter(([_, status]) => status === 'Error')
        .flatMap(([operationId]) => {
          const op = attachmentOperations.find(
            (op) => op.entity.id === operationId,
          );
          if (op) return [op];
          return [];
        });
      onExit(successfulOperations, failedOperations);
    }
    handleClose();
    navigate(redirectUrl);
  };
  function AttachmentList() {
    const columns: Column<{
      action: AttachmentAction;
      type: ENTITY_TYPE;
      entityName: string;
      id: string;
    }>[] = [
      {
        Header: 'Action',
        accessor: 'action',
        cellStyle: {
          width: '12.5%',
        },
        Cell: ({ value }: { value: AttachmentAction }) => {
          return value === AttachmentAction.ADD ? (
            <span>
              <Icon name="Link" /> Attach
            </span>
          ) : (
            <Box color="statusCritical">
              <Icon name="Unlink" /> Detach
            </Box>
          );
        },
      },
      {
        Header: 'Type',
        accessor: 'type',
        cellStyle: {
          width: '12.5%',
        },
        Cell: ({ value }: { value: ENTITY_TYPE }) => {
          return <EntityIcon type={value} />;
        },
      },
      {
        Header: 'Entity name',
        accessor: 'entityName',
        cellStyle: {
          width: '42.5%',
        },
      },
      {
        Header: 'Attachment status',
        accessor: 'id',
        cellStyle: {
          width: '32.5%',
        },
        Cell: ({ value: resourceId }: { value: string }) => {
          if (attachmentOperationsStatuses[resourceId] === 'Error') {
            return (
              <Box display="flex" gap={8} alignItems="center">
                <Icon color="statusCritical" name="Times-circle" />
                {attachmentOperationsStatuses[resourceId]}{' '}
                <Button
                  size="inline"
                  onClick={attach}
                  variant="outline"
                  label="Retry"
                />
              </Box>
            );
          }
          if (attachmentOperationsStatuses[resourceId] === 'Success') {
            return (
              <Box display="flex" gap={8} alignItems="center">
                <Icon color="statusHealthy" name="Check-circle" />
                {attachmentOperationsStatuses[resourceId]}
              </Box>
            );
          }
          return (
            <>
              {attachmentOperationsStatuses[resourceId] ||
                'Waiting for confirmation'}
            </>
          );
        },
      },
    ];

    return (
      <div
        style={{
          height: '25rem',
          // Shrink below 25rem on short viewports so the whole modal fits and
          // only the table scrolls internally (avoids a modal + table double
          // scrollbar).
          //
          // Limitation: 16rem is a hand-tuned approximation of the modal chrome
          // outside this wrapper (viewport margins + header + footer + body
          // padding). It is coupled to the Modal's internal spacing — if that
          // spacing changes, this value can drift and the double scrollbar may
          // reappear on borderline viewport heights. The proper fix is at the
          // Modal level: make ModalBody a flex column so a single scrolling
          // child shrinks to fit without a magic number here.
          maxHeight: 'calc(100vh - 16rem)',
          width: '50rem',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div>The following entities will be attached or detached: </div>
        <Box display="flex" gap={24} alignItems="center">
          <SecondaryText>
            <EntityIcon type={resourceType} />
          </SecondaryText>
          <p>{resourceName}</p>
        </Box>
        <div style={{ flex: 1, minHeight: 0 }}>
          <Table
            status="success"
            columns={columns}
            data={attachmentOperationsFlat}
            defaultSortingKey={'entityName'}
          >
            <Table.SingleSelectableContent
              rowHeight="h32"
              separationLineVariant="backgroundLevel3"
              children={(Rows) => {
                return <>{Rows}</>;
              }}
            ></Table.SingleSelectableContent>
          </Table>
        </div>
      </div>
    );
  }

  return (
    <>
      <Button
        label="Cancel"
        variant="outline"
        disabled={cancelButtonDisabled}
        onClick={() => {
          if (onCancel) onCancel();
          navigate(redirectUrl);
        }}
      />
      <Button
        icon={<Icon name="Save" />}
        label="Save"
        onClick={() => {
          setAttachmentOperationsStatuses({});
          setIsModalOpen(true);
        }}
        variant="primary"
        disabled={attachmentOperations.length === 0}
      />

      <Modal
        close={isAttachNotDone ? handleClose : handleExit}
        isOpen={isModalOpen}
        wide
        title="Attachment"
        actions={
          isAttachNotDone
            ? {
                cancel: { label: 'Cancel', onClick: handleClose },
                confirm: {
                  label: 'Confirm',
                  icon: 'Arrow-right',
                  onClick: attach,
                },
              }
            : {
                confirm: {
                  label: 'Exit',
                  icon: 'Arrow-right',
                  onClick: handleExit,
                },
              }
        }
      >
        <AttachmentList />
      </Modal>
    </>
  );
}
