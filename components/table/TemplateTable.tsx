import {
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TablePagination, TableRow,
  Toolbar
} from "@mui/material";
import s from "../../styles/components/table/Table.module.css";
import {useContext, useRef, useState} from "react";
import FillElement from "../service/FillElement";
import {TableContext} from "@/components/assemblies/components/table/checklist/ChecklistTasksTable";

export interface IColumn {
  header: ({key}: {key: number | string}) => JSX.Element
  item: ({item, key}: {item: any, key: number | string}) => JSX.Element
}

function TemplateTableToolbar({toolbarItems, splitterVisible}:
  {toolbarItems: (() => JSX.Element)[], splitterVisible: boolean}) {
  if (!toolbarItems) {
    return null
  }
  
  return (
    <>
      <Toolbar className={s.toolbar}>
        {toolbarItems.map((ToolbarItem, key) => {
          return <ToolbarItem key={key}/>
        })}
      </Toolbar>
      <hr className={[s.tableSplitter, splitterVisible ? null : s.invisible].join(' ')}/>
    </>
  )
}

function TemplateTableHeader({columns}: {columns: IColumn[]}) {
  return (
    <TableHead>
      <TableRow>
        {columns.map((column, columnNumber) => {
          return column.header({key: columnNumber})
        })}
      </TableRow>
    </TableHead>
  )
}

function TemplateTableBody({
  items,
  columns
}: {items: any[], columns: IColumn[]}) {
  function ElementsRow({item}: {item: any}) {
    return (
      <TableRow>
        {columns.map((column, columnNumber) => {
          return column.item({item, key: columnNumber})
        })}
      </TableRow>
    )
  }

  return (
    <TableBody>
      {items.map((item, index) => <ElementsRow item={item} key={index}/>)}
    </TableBody>
  )
}

/**
 *
 * @param items
 * @param columns
 * @param toolbarItems
 * @param dense
 * @param toolbarSplitterVisible
 */
export default function TemplateTable({
                                        items,
                                        columns,
                                        toolbarItems = [],
                                        dense = false,
                                        toolbarSplitterVisible = false
}: {
  items: any[],
  columns: IColumn[],
  toolbarItems: (() => JSX.Element)[],
  dense?: boolean,
  toolbarSplitterVisible?: boolean
}) {
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const {currentPage, onCurrentPageChanged} = useContext(TableContext);

  return (
    <div style={{width: '100%', height: '100%'}} className={s.flexColumn}>
      <TemplateTableToolbar toolbarItems={toolbarItems} splitterVisible={toolbarSplitterVisible} />
      <TableContainer className={s.tableContainer}>
        <Table size={dense ? 'small' : 'medium'}>
          <TemplateTableHeader columns={columns} />
          <TemplateTableBody items={items.slice(currentPage * rowsPerPage, currentPage * rowsPerPage + rowsPerPage)}
                             columns={columns} />
        </Table>
      </TableContainer>
      <TablePagination
        className={s.pagination}
        rowsPerPageOptions={[5, 10, 25, 50, 100]}
        component="div"
        count={items.length}
        rowsPerPage={rowsPerPage}
        page={currentPage}
        onPageChange={(e, newPage) => onCurrentPageChanged(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10))
          onCurrentPageChanged(0)
        }}
      />
    </div>
  )
}