# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,950、ページの関数の一番上の関数 1,569、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22311 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30076 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29118 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23684 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22055 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5046 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26981 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25105 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15878 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33509 | 202 | settings | 0520-settings.js |
| openPlot | 13047 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21141 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24323 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31785 | 191 | tools | 0480-tools-1.js |
| openWhole | 8659 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18464 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20135 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19226 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16101 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20933 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30813 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28719 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25412 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31543 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16666 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15623 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10881 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15378 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13724 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20607 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11029 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1508 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2498 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27211 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10392 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1515 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2004 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2239 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25585 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7813 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2463 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25713 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28992 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1512 | 45 | 2 | keepLine, releaseKept |
| histSel | 1488 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1517 | 7 | 2 | liveCell, liveCellOff |
| page | 1799 | 7 | 2 | setPage, settingsChanged |
| sugData | 11907 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35578 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1488 | 4 | 2 | closeNews, showNews |
| memory | 1490 | 4 | 2 | memAdd, memOp |
| fromBand | 1518 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5023 | 3 | 2 | commit, commitWork |
| stopping | 5023 | 3 | 2 | commit, commitWork |
| skinTip | 35643 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1488 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1517 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1588 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1516 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5023 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11369 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11907 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34325 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3066 | 11 | 1 | startEngine |
| ansNos | 1401 | 8 | 1 | setAnsNos |
| PRO | 971 | 6 | 1 | proChanged |
| keysFolded | 2048 | 6 | 1 | foldKeys |
| dualKeys | 2004 | 5 | 1 | applyDualKeys |
| histTouching | 1531 | 4 | 1 | histTouchEnd |
| rpnKeys | 1957 | 4 | 1 | buildKeypad |
| digitsSeen | 26426 | 4 | 1 | digitsMark |
| histReveal | 1521 | 3 | 1 | revealHistLine |
| pinch | 1648 | 3 | 1 | bindPinch |
| engineName | 33838 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1516 | 2 | 1 | showPreview |
| progEl | 2176 | 2 | 1 | progBand |
| previewTimer | 3066 | 2 | 1 | exprChanged |
| busyTimer | 5023 | 2 | 1 | commitWork |
| flashTimer | 5317 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 723 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 743 | 4 | — | 0050-number-format.js |
| localeFormat | 750 | 11 | — | 0050-number-format.js |
| groupLike | 768 | 14 | — | 0050-number-format.js |
| applyNumFmt | 783 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 805 | 13 | — | 0050-number-format.js |
| isDigit | 818 | 1 | — | 0050-number-format.js |
| ungroupDots | 824 | 4 | — | 0050-number-format.js |
| toInternal | 828 | 10 | — | 0050-number-format.js |
| toDisplay | 839 | 8 | — | 0050-number-format.js |
| mathSource | 850 | 13 | — | 0050-number-format.js |
| commaMath | 864 | 17 | — | 0050-number-format.js |
| decSign | 882 | 1 | — | 0050-number-format.js |
| digitSpaces | 894 | 21 | — | 0050-number-format.js |
| groupedRun | 918 | 11 | — | 0050-number-format.js |
| formatProblem | 930 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 972 | 8 | — | 0060-pro.js |
| proOffered | 980 | 1 | — | 0060-pro.js |
| hasPro | 981 | 1 | — | 0060-pro.js |
| proGate | 1052 | 6 | — | 0060-pro.js |
| maxPrecision | 1058 | 1 | — | 0060-pro.js |
| try3dLeft | 1068 | 4 | — | 0060-pro.js |
| can3d | 1072 | 1 | — | 0060-pro.js |
| may3d | 1074 | 1 | — | 0060-pro.js |
| open3dOk | 1076 | 6 | — | 0060-pro.js |
| startTry3d | 1082 | 6 | — | 0060-pro.js |
| endTry3d | 1089 | 7 | — | 0060-pro.js |
| showTry3d | 1096 | 1 | — | 0060-pro.js |
| trycadLeft | 1101 | 1 | — | 0060-pro.js |
| trycadMark | 1105 | 1 | — | 0060-pro.js |
| trycadWasOn | 1106 | 1 | — | 0060-pro.js |
| cadOk | 1107 | 12 | — | 0060-pro.js |
| endTrycad | 1119 | 6 | — | 0060-pro.js |
| left3d | 1127 | 6 | — | 0060-pro.js |
| reviewApi | 1157 | 4 | — | 0060-pro.js |
| reviewRec | 1161 | 1 | — | 0060-pro.js |
| installTime | 1169 | 6 | — | 0060-pro.js |
| reviewWhy | 1176 | 22 | — | 0060-pro.js |
| reviewMoment | 1199 | 6 | — | 0060-pro.js |
| askReview | 1205 | 6 | — | 0060-pro.js |
| reviewNote | 1211 | 1 | — | 0060-pro.js |
| noteUse | 1217 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1222 | 9 | — | 0060-pro.js |
| reviewDone | 1232 | 7 | — | 0060-pro.js |
| decimalsOnly | 1246 | 1 | — | 0060-pro.js |
| optsFor | 1247 | 4 | — | 0060-pro.js |
| addNotes | 1254 | 4 | — | 0060-pro.js |
| exactBeside | 1261 | 4 | — | 0060-pro.js |
| plainerForms | 1265 | 16 | — | 0060-pro.js |
| engineOpts | 1281 | 7 | — | 0060-pro.js |
| timeLimit | 1291 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1309 | 14 | — | 0070-history.js |
| histLineCheck | 1349 | 16 | — | 0070-history.js |
| validAnsNo | 1365 | 1 | — | 0070-history.js |
| histNoOf | 1383 | 1 | — | 0070-history.js |
| numberLines | 1386 | 6 | histNo | 0070-history.js |
| ansSkip | 1400 | 1 | — | 0070-history.js |
| setAnsNos | 1409 | 4 | ansNos | 0070-history.js |
| ansOf | 1415 | 13 | — | 0070-history.js |
| ansFollowHistory | 1430 | 12 | — | 0070-history.js |
| ansNowIndex | 1443 | 6 | — | 0070-history.js |
| toAsk | 1462 | 1 | — | 0070-history.js |
| askUses | 1463 | 15 | — | 0070-history.js |
| saveHistoryNow | 1478 | 1 | — | 0070-history.js |
| trimHistory | 1481 | 6 | — | 0070-history.js |
| clip | 1493 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1542 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1548 | 1 | — | 0080-elements-1.js |
| histUser | 1549 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1550 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1576 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1591 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1602 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1624 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1630 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1649 | 1 | — | 0080-elements-1.js |
| pinchApply | 1652 | 9 | — | 0080-elements-1.js |
| freezeLong | 1665 | 9 | — | 0080-elements-1.js |
| thawLong | 1674 | 1 | — | 0080-elements-1.js |
| bindPinch | 1675 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1785 | 1 | — | 0080-elements-1.js |
| makeKey | 1824 | 44 | — | 0080-elements-1.js |
| bindPress | 1871 | 26 | — | 0080-elements-1.js |
| openVarPop | 1900 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1914 | 1 | — | 0080-elements-1.js |
| symPage | 1918 | 22 | — | 0080-elements-1.js |
| symFields | 1941 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1958 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2006 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2029 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2030 | 12 | — | 0080-elements-1.js |
| foldKeys | 2049 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2065 | 35 | — | 0080-elements-1.js |
| setPage | 2100 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2113 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2126 | 9 | — | 0080-elements-1.js |
| progOn | 2146 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2147 | 4 | — | 0080-elements-1.js |
| progType | 2152 | 7 | — | 0080-elements-1.js |
| progInt | 2160 | 5 | — | 0080-elements-1.js |
| progParts | 2165 | 11 | — | 0080-elements-1.js |
| progBand | 2177 | 10 | progEl | 0080-elements-1.js |
| progSave | 2187 | 1 | — | 0080-elements-1.js |
| rpnClean | 2203 | 9 | — | 0080-elements-1.js |
| rpnItem | 2213 | 8 | — | 0080-elements-1.js |
| rpnLine | 2222 | 1 | — | 0080-elements-1.js |
| rpnFill | 2224 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2231 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2238 | 1 | — | 0080-elements-1.js |
| rpnSave | 2240 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2241 | 1 | — | 0080-elements-1.js |
| rpnKey | 2245 | 7 | — | 0080-elements-1.js |
| rpnArg | 2255 | 14 | — | 0080-elements-1.js |
| rpnWork | 2272 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2282 | 1 | — | 0080-elements-1.js |
| rpnTake | 2283 | 15 | — | 0080-elements-1.js |
| rpnOp | 2298 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2323 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2334 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2345 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2351 | 7 | — | 0080-elements-1.js |
| rpnShown | 2362 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2375 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2406 | 6 | — | 0080-elements-1.js |
| progRefresh | 2413 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2418 | 37 | — | 0080-elements-1.js |
| offerUndo | 2464 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2469 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2487 | 8 | — | 0080-elements-1.js |
| tgt | 2499 | 1 | — | 0080-elements-1.js |
| targetChanged | 2500 | 1 | — | 0080-elements-1.js |
| boxSelected | 2502 | 1 | — | 0080-elements-1.js |
| insert | 2503 | 32 | — | 0080-elements-1.js |
| naturalKey | 2540 | 17 | — | 0080-elements-1.js |
| naturalMove | 2559 | 11 | — | 0080-elements-1.js |
| mlOn | 2577 | 1 | — | 0080-elements-1.js |
| mlLoad | 2578 | 10 | — | 0080-elements-1.js |
| mlSetup | 2589 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2618 | 1 | — | 0080-elements-1.js |
| mlFromField | 2621 | 12 | — | 0080-elements-1.js |
| mlChanged | 2634 | 12 | — | 0080-elements-1.js |
| mlTidy | 2649 | 5 | — | 0080-elements-1.js |
| mlWords | 2655 | 5 | — | 0080-elements-1.js |
| mlTeX | 2665 | 15 | — | 0080-elements-1.js |
| mlInsert | 2681 | 11 | — | 0080-elements-1.js |
| mlAction | 2693 | 9 | — | 0080-elements-1.js |
| action | 2702 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2792 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2910 | 14 | — | 0080-elements-1.js |
| autosize | 2924 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2946 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2953 | 15 | — | 0080-elements-1.js |
| revealX | 2968 | 15 | — | 0080-elements-1.js |
| focusExpr | 2983 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3001 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3033 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3049 | 7 | — | 0090-elements-2.js |
| normalizeField | 3056 | 7 | — | 0090-elements-2.js |
| noteField | 3073 | 9 | — | 0090-elements-2.js |
| stepField | 3082 | 13 | — | 0090-elements-2.js |
| syncTyping | 3097 | 1 | — | 0090-elements-2.js |
| exprChanged | 3098 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3119 | 1 | — | 0090-elements-2.js |
| updateMathView | 3123 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3153 | 8 | — | 0090-elements-2.js |
| mathMarks | 3164 | 9 | — | 0090-elements-2.js |
| naturalSource | 3176 | 8 | — | 0090-elements-2.js |
| revealAt | 3184 | 10 | — | 0090-elements-2.js |
| revealIn | 3195 | 5 | — | 0090-elements-2.js |
| inputNotes | 3232 | 80 | — | 0090-elements-2.js |
| withNotes | 3313 | 10 | — | 0090-elements-2.js |
| previewFor | 3325 | 25 | — | 0090-elements-2.js |
| runPreview | 3350 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3387 | 16 | — | 0090-elements-2.js |
| shownText | 3404 | 6 | — | 0090-elements-2.js |
| displayResult | 3410 | 6 | — | 0090-elements-2.js |
| copyResultText | 3418 | 5 | — | 0090-elements-2.js |
| latexOf | 3426 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3460 | 20 | — | 0090-elements-2.js |
| ungroupText | 3482 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3488 | 4 | — | 0090-elements-2.js |
| resultText | 3492 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3503 | 40 | — | 0090-elements-2.js |
| supText | 3556 | 1 | — | 0090-elements-2.js |
| topApprox | 3558 | 13 | — | 0090-elements-2.js |
| resultLines | 3572 | 7 | — | 0090-elements-2.js |
| hasUnits | 3580 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3585 | 7 | — | 0090-elements-2.js |
| numberNodes | 3595 | 41 | — | 0090-elements-2.js |
| plainInto | 3637 | 13 | — | 0090-elements-2.js |
| groupText | 3656 | 14 | — | 0090-elements-2.js |
| mathWords | 3674 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3738 | 8 | — | 0090-elements-2.js |
| mjLoad | 3752 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3772 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3809 | 7 | — | 0090-elements-2.js |
| showResult | 3816 | 20 | — | 0090-elements-2.js |
| fitLines | 3838 | 27 | — | 0090-elements-2.js |
| mathResult | 3871 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4011 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4012 | 6 | — | 0090-elements-2.js |
| endsOpen | 4019 | 1 | — | 0090-elements-2.js |
| localMessage | 4020 | 13 | — | 0090-elements-2.js |
| sayable | 4041 | 1 | — | 0090-elements-2.js |
| POLE | 4042 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4043 | 1 | — | 0090-elements-2.js |
| typedCall | 4045 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4056 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4069 | 1 | — | 0100-giac-1.js |
| casKind | 4070 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4089 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4101 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4111 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4121 | 10 | — | 0100-giac-1.js |
| casHint | 4132 | 13 | — | 0100-giac-1.js |
| casLoad | 4148 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4152 | 9 | — | 0100-giac-1.js |
| casFailText | 4163 | 1 | — | 0100-giac-1.js |
| casPlain | 4170 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4171 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4176 | 6 | — | 0100-giac-1.js |
| casSame | 4184 | 5 | — | 0100-giac-1.js |
| casNum | 4205 | 6 | — | 0100-giac-1.js |
| casClose | 4213 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4218 | 1 | — | 0100-giac-1.js |
| listOf | 4219 | 1 | — | 0100-giac-1.js |
| casCheck | 4220 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4328 | 5 | — | 0100-giac-1.js |
| casDefinite | 4338 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4390 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4422 | 23 | — | 0100-giac-1.js |
| topSplit | 4446 | 9 | — | 0100-giac-1.js |
| casAngled | 4461 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4467 | 12 | — | 0100-giac-1.js |
| casTry | 4479 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4614 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4633 | 65 | — | 0100-giac-1.js |
| topArgs | 4699 | 10 | — | 0100-giac-1.js |
| engineForm | 4713 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4714 | 77 | — | 0100-giac-1.js |
| exactAgain | 4802 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4813 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4850 | 15 | — | 0100-giac-1.js |
| quantityName | 4865 | 1 | — | 0100-giac-1.js |
| dimText | 4867 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4879 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4884 | 25 | — | 0100-giac-1.js |
| showPreview | 4917 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4929 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4930 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4931 | 36 | — | 0100-giac-1.js |
| inchHint | 4970 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4981 | 1 | — | 0100-giac-1.js |
| symbolNote | 4984 | 20 | — | 0100-giac-1.js |
| inchNote | 5004 | 11 | — | 0100-giac-1.js |
| cutMessage | 5016 | 6 | — | 0100-giac-1.js |
| commit | 5034 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5046 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5311 | 1 | — | 0100-giac-1.js |
| keptStale | 5312 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5314 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5318 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5325 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5369 | 19 | — | 0100-giac-1.js |
| releaseKept | 5390 | 31 | kept | 0100-giac-1.js |
| keptCut | 5426 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5474 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5497 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5507 | 16 | — | 0100-giac-1.js |
| definitionMade | 5523 | 27 | — | 0100-giac-1.js |
| setInput | 5550 | 8 | — | 0100-giac-1.js |
| hasAns | 5564 | 1 | — | 0110-giac-2.js |
| ansResolved | 5565 | 13 | — | 0110-giac-2.js |
| ansAgain | 5583 | 22 | ansLater | 0110-giac-2.js |
| announce | 5628 | 7 | — | 0110-giac-2.js |
| formBoxes | 5661 | 1 | — | 0110-giac-2.js |
| cfRow | 5663 | 1 | — | 0110-giac-2.js |
| cfCol | 5664 | 1 | — | 0110-giac-2.js |
| cfOp | 5665 | 1 | — | 0110-giac-2.js |
| cfBig | 5666 | 1 | — | 0110-giac-2.js |
| cfT | 5667 | 1 | — | 0110-giac-2.js |
| cfLbl | 5668 | 1 | — | 0110-giac-2.js |
| textWidth | 5768 | 1 | — | 0110-giac-2.js |
| cfTeX | 5770 | 1 | — | 0110-giac-2.js |
| renderTeX | 5771 | 4 | — | 0110-giac-2.js |
| scanBox | 5779 | 11 | — | 0110-giac-2.js |
| boxText | 5791 | 5 | — | 0110-giac-2.js |
| isName | 5796 | 1 | — | 0110-giac-2.js |
| asUnknown | 5799 | 5 | — | 0110-giac-2.js |
| formUnknown | 5807 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5809 | 9 | — | 0110-giac-2.js |
| formVar | 5819 | 5 | — | 0110-giac-2.js |
| formValue | 5824 | 10 | — | 0110-giac-2.js |
| eqNames | 5835 | 4 | — | 0110-giac-2.js |
| countEq | 5839 | 1 | — | 0110-giac-2.js |
| formProblems | 5841 | 36 | — | 0110-giac-2.js |
| formMissing | 5878 | 9 | — | 0110-giac-2.js |
| openForm | 5888 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6009 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6071 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6095 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6145 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6149 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6184 | 7 | — | 0110-giac-2.js |
| showCellPos | 6191 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6196 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6224 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6234 | 1 | — | 0110-giac-2.js |
| buildEquations | 6235 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6269 | 2 | — | 0110-giac-2.js |
| removeEquation | 6271 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6282 | 6 | — | 0110-giac-2.js |
| eqSide | 6289 | 5 | — | 0110-giac-2.js |
| solveExpr | 6294 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6308 | 4 | — | 0110-giac-2.js |
| closeForm | 6312 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6324 | 4 | — | 0110-giac-2.js |
| focusBox | 6331 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6340 | 11 | — | 0110-giac-2.js |
| formEnter | 6354 | 17 | — | 0110-giac-2.js |
| formChanged | 6371 | 63 | — | 0110-giac-2.js |
| revealResult | 6438 | 14 | — | 0110-giac-2.js |
| formInsert | 6453 | 17 | — | 0110-giac-2.js |
| formCalculate | 6470 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6503 | 8 | — | 0110-giac-2.js |
| formRestore | 6511 | 8 | — | 0110-giac-2.js |
| formRemember | 6520 | 19 | — | 0110-giac-2.js |
| keepDraft | 6542 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6547 | 5 | — | 0110-giac-2.js |
| formStep | 6553 | 14 | — | 0110-giac-2.js |
| formClear | 6567 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6578 | 23 | — | 0110-giac-2.js |
| matrixCells | 6602 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6612 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6625 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6642 | 11 | — | 0110-giac-2.js |
| pasteValue | 6655 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6663 | 10 | — | 0110-giac-2.js |
| pastedValues | 6674 | 12 | — | 0110-giac-2.js |
| pasteText | 6688 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6694 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6761 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6770 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6799 | 27 | — | 0110-giac-2.js |
| parseBlock | 6826 | 17 | — | 0110-giac-2.js |
| formPaste | 6843 | 42 | — | 0110-giac-2.js |
| splitTop | 6887 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6898 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6941 | 8 | — | 0110-giac-2.js |
| hasX | 6955 | 1 | — | 0110-giac-2.js |
| hasVar | 6956 | 1 | — | 0110-giac-2.js |
| r6 | 6957 | 1 | — | 0110-giac-2.js |
| eqVars | 6958 | 4 | — | 0110-giac-2.js |
| formGraphable | 6962 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6982 | 11 | — | 0110-giac-2.js |
| around | 6993 | 1 | — | 0110-giac-2.js |
| pairText | 6994 | 1 | — | 0110-giac-2.js |
| formGraph | 6995 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7079 | 11 | — | 0120-giac-3.js |
| plotSystem | 7091 | 15 | — | 0120-giac-3.js |
| matrixRows | 7117 | 15 | — | 0120-giac-3.js |
| graphRoute | 7132 | 32 | — | 0120-giac-3.js |
| graphOf | 7164 | 23 | — | 0120-giac-3.js |
| graphLabel | 7188 | 2 | — | 0120-giac-3.js |
| plottable | 7195 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7204 | 1 | — | 0120-giac-3.js |
| beforeClose | 7206 | 4 | — | 0120-giac-3.js |
| selectBox | 7212 | 17 | — | 0120-giac-3.js |
| firstPart | 7231 | 5 | — | 0120-giac-3.js |
| referenceParts | 7249 | 1 | — | 0120-giac-3.js |
| referenceText | 7250 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7251 | 1 | — | 0120-giac-3.js |
| lineRefs | 7253 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7254 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7276 | 16 | — | 0120-giac-3.js |
| rowValue | 7297 | 7 | — | 0120-giac-3.js |
| insertText | 7307 | 7 | — | 0120-giac-3.js |
| wrapValue | 7314 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7328 | 7 | — | 0120-giac-3.js |
| roundHowText | 7336 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7342 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7367 | 4 | — | 0120-giac-3.js |
| halfUlp | 7372 | 5 | — | 0120-giac-3.js |
| keptValue | 7384 | 7 | — | 0120-giac-3.js |
| applyUnc | 7393 | 10 | — | 0120-giac-3.js |
| settlePM | 7407 | 1 | — | 0120-giac-3.js |
| settleUnc | 7412 | 21 | — | 0120-giac-3.js |
| pmRight | 7451 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7452 | 1 | — | 0120-giac-3.js |
| lossKind | 7453 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7468 | 1 | — | 0120-giac-3.js |
| lossFound | 7471 | 17 | — | 0120-giac-3.js |
| settleLoss | 7490 | 31 | — | 0120-giac-3.js |
| lossPreview | 7523 | 6 | — | 0120-giac-3.js |
| decParts | 7531 | 6 | — | 0120-giac-3.js |
| sigDigits | 7538 | 1 | — | 0120-giac-3.js |
| roundSig | 7540 | 12 | — | 0120-giac-3.js |
| decAgree | 7553 | 7 | — | 0120-giac-3.js |
| curPrecision | 7561 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7565 | 1 | — | 0120-giac-3.js |
| ansBack | 7581 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7600 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7603 | 1 | — | 0120-giac-3.js |
| bigTried | 7604 | 1 | — | 0120-giac-3.js |
| hpGet | 7605 | 1 | — | 0120-giac-3.js |
| selUnc | 7609 | 5 | — | 0120-giac-3.js |
| lineUsable | 7615 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7617 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7621 | 5 | — | 0120-giac-3.js |
| refApprox | 7627 | 10 | — | 0120-giac-3.js |
| refineRefs | 7641 | 30 | — | 0120-giac-3.js |
| lineAgain | 7676 | 1 | — | 0120-giac-3.js |
| bigExact | 7677 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7719 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7731 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7737 | 4 | — | 0120-giac-3.js |
| insertResult | 7742 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7780 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7789 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7791 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7797 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7798 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7806 | 1 | — | 0120-giac-3.js |
| renderHistory | 7814 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7853 | 4 | — | 0120-giac-3.js |
| drawOlder | 7857 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7872 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7876 | 12 | — | 0120-giac-3.js |
| historyItem | 7889 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7952 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7978 | 16 | — | 0120-giac-3.js |
| oneItems | 7999 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8000 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8001 | 11 | — | 0120-giac-3.js |
| oneLines | 8012 | 14 | — | 0120-giac-3.js |
| edgeFade | 8028 | 6 | — | 0120-giac-3.js |
| fadeSel | 8038 | 1 | — | 0120-giac-3.js |
| fadesIn | 8039 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8052 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8061 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8087 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8138 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8139 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8147 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8181 | 89 | — | 0120-giac-3.js |
| functionOfX | 8273 | 8 | — | 0120-giac-3.js |
| outerParens | 8282 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8301 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8360 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8370 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8380 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8393 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8397 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8409 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8420 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8423 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8443 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8449 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8450 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8457 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8484 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8504 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8617 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8659 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8848 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8913 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8945 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8965 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10077 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10089 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10112 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10115 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10119 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10136 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10137 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10149 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10160 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10222 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10261 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10376 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10418 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10425 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10426 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10439 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10440 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10441 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10447 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10473 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10481 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10547 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10589 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10598 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10607 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10616 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10626 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10640 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10656 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10661 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10673 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10674 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10675 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10677 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10680 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10684 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10687 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10698 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10699 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10716 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10731 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10732 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10734 | 33 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10772 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10788 | 17 | — | 0150-a-line-of-the.js |
| isAnsNow | 10808 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10809 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10820 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10833 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10867 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10881 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11021 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11030 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11048 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11057 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11078 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11084 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11105 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11111 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11121 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11136 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11168 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11173 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11212 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11231 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11275 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11342 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11350 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11370 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11375 | 14 | — | 0160-examples.js |
| runStarter | 11389 | 6 | nextOpts | 0160-examples.js |
| useExample | 11537 | 5 | — | 0160-examples.js |
| openExamples | 11542 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11576 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11611 | 7 | — | 0170-catalogs.js |
| catName | 11655 | 1 | — | 0170-catalogs.js |
| openCatalog | 11774 | 73 | — | 0170-catalogs.js |
| catalogRow | 11847 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11880 | 11 | — | 0170-catalogs.js |
| useItem | 11891 | 5 | — | 0170-catalogs.js |
| unitText | 11933 | 5 | — | 0170-catalogs.js |
| loadSugData | 11938 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11945 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11973 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11989 | 15 | — | 0170-catalogs.js |
| unitsIn | 12006 | 14 | — | 0170-catalogs.js |
| unitNote | 12020 | 1 | — | 0170-catalogs.js |
| conversionChips | 12022 | 13 | — | 0170-catalogs.js |
| nameChips | 12037 | 40 | — | 0170-catalogs.js |
| unitCategory | 12078 | 4 | — | 0170-catalogs.js |
| showSuggest | 12082 | 11 | — | 0170-catalogs.js |
| applySuggest | 12094 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12115 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12155 | 62 | — | 0170-catalogs.js |
| argContext | 12222 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12240 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12275 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12303 | 1 | — | 0180-plot.js |
| topParts | 12305 | 12 | — | 0180-plot.js |
| topEquals | 12318 | 9 | — | 0180-plot.js |
| lineItems | 12330 | 28 | — | 0180-plot.js |
| equal2dKey | 12362 | 1 | — | 0180-plot.js |
| equal2dFor | 12363 | 9 | — | 0180-plot.js |
| plotItems | 12372 | 7 | — | 0180-plot.js |
| itemDefines | 12382 | 1 | — | 0180-plot.js |
| boxKind | 12396 | 1 | — | 0180-plot.js |
| tRange | 12398 | 1 | — | 0180-plot.js |
| sampleCurve | 12400 | 27 | — | 0180-plot.js |
| marchCells | 12429 | 48 | — | 0180-plot.js |
| gridAxis | 12477 | 1 | — | 0180-plot.js |
| computeImplicit | 12479 | 50 | — | 0180-plot.js |
| implicitWindow | 12530 | 8 | — | 0180-plot.js |
| shownExpr | 12541 | 1 | — | 0180-plot.js |
| setItems | 12542 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12582 | 1 | — | 0190-sliders.js |
| sliderLetters | 12584 | 13 | — | 0190-sliders.js |
| withSliders | 12598 | 4 | — | 0190-sliders.js |
| sliderOf | 12605 | 9 | — | 0190-sliders.js |
| sliderSet | 12614 | 5 | — | 0190-sliders.js |
| sliderNum | 12620 | 5 | — | 0190-sliders.js |
| sliderValues | 12625 | 5 | — | 0190-sliders.js |
| sliderShown | 12630 | 1 | — | 0190-sliders.js |
| sliderBox | 12633 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12759 | 22 | — | 0190-sliders.js |
| sliderGif | 12783 | 39 | — | 0190-sliders.js |
| frameWithBand | 12823 | 12 | — | 0190-sliders.js |
| closedCurve | 12837 | 6 | — | 0190-sliders.js |
| selfCrossings | 12849 | 35 | — | 0190-sliders.js |
| crossesItself | 12884 | 38 | — | 0190-sliders.js |
| overlapShare | 12925 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12961 | 1 | — | 0190-sliders.js |
| curveValue | 12962 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12976 | 23 | — | 0190-sliders.js |
| computeCurves | 12999 | 9 | — | 0190-sliders.js |
| curvesBox | 13009 | 8 | — | 0190-sliders.js |
| drawCurves | 13017 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13037 | 10 | — | 0190-sliders.js |
| openPlot | 13047 | 197 | — | 0190-sliders.js |
| openPlotWith | 13252 | 30 | — | 0190-sliders.js |
| askEngine | 13288 | 4 | — | 0190-sliders.js |
| numValue | 13296 | 4 | — | 0190-sliders.js |
| exactText | 13301 | 4 | — | 0190-sliders.js |
| applyPending | 13306 | 45 | — | 0190-sliders.js |
| compute | 13351 | 92 | — | 0190-sliders.js |
| autoView | 13443 | 50 | — | 0190-sliders.js |
| ctlRoom | 13494 | 4 | — | 0190-sliders.js |
| withoutRoom | 13499 | 5 | — | 0190-sliders.js |
| gifRoom | 13505 | 5 | — | 0190-sliders.js |
| niceStep | 13510 | 6 | — | 0190-sliders.js |
| engineNum | 13517 | 3 | — | 0190-sliders.js |
| fmt | 13521 | 7 | — | 0190-sliders.js |
| gridValues | 13530 | 8 | — | 0190-sliders.js |
| viewOk | 13539 | 4 | — | 0190-sliders.js |
| draw | 13543 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13654 | 27 | — | 0190-sliders.js |
| shortValue | 13683 | 10 | — | 0190-sliders.js |
| zoom | 13693 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13724 | 134 | — | 0190-sliders.js |
| showPoint | 13858 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13884 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13933 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13934 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13939 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13955 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13959 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13960 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13975 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14002 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14012 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14033 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14085 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14089 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14090 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14092 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14101 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14112 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14123 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14134 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14158 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14171 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14192 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14199 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14206 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14225 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14245 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14258 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14287 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14292 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14305 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14313 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14315 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14334 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14357 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14363 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14370 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14389 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14415 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14427 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14440 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14447 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14448 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14450 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14451 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14457 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14474 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14501 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14569 | 56 | — | 0230-area.js |
| syncAreaBox | 14626 | 8 | — | 0230-area.js |
| setAreaOpen | 14636 | 11 | — | 0230-area.js |
| revToggled | 14649 | 11 | — | 0230-area.js |
| revFailed | 14668 | 6 | — | 0230-area.js |
| revLit | 14674 | 1 | — | 0230-area.js |
| revTo3d | 14675 | 25 | — | 0230-area.js |
| revHint | 14702 | 5 | — | 0230-area.js |
| revReady | 14709 | 7 | — | 0230-area.js |
| buildShapes | 14720 | 27 | — | 0230-area.js |
| buildShapes2d | 14747 | 1 | — | 0230-area.js |
| drawShape2d | 14750 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14761 | 19 | — | 0230-area.js |
| areaG | 14780 | 1 | — | 0230-area.js |
| areaTyped | 14784 | 1 | — | 0230-area.js |
| areaPairChanged | 14785 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14852 | 16 | — | 0230-area.js |
| findCrossings | 14870 | 32 | — | 0230-area.js |
| niceNumber | 14904 | 14 | — | 0230-area.js |
| short | 14918 | 1 | — | 0230-area.js |
| numberPart | 14920 | 4 | — | 0230-area.js |
| splitRoots | 14925 | 8 | — | 0230-area.js |
| computeArea | 14936 | 10 | — | 0230-area.js |
| areaKey | 14947 | 4 | — | 0230-area.js |
| showAreaMode | 14951 | 7 | — | 0230-area.js |
| setAreaMode | 14958 | 11 | — | 0230-area.js |
| revealArea | 14970 | 9 | — | 0230-area.js |
| computeAreaOnly | 14980 | 72 | — | 0230-area.js |
| numberPartVec | 15052 | 1 | — | 0230-area.js |
| seriesY | 15055 | 11 | — | 0230-area.js |
| drawArea | 15066 | 88 | — | 0230-area.js |
| fmtK | 15155 | 5 | — | 0230-area.js |
| revState | 15161 | 4 | — | 0230-area.js |
| revUndoable | 15165 | 12 | — | 0230-area.js |
| revRestore | 15177 | 7 | — | 0230-area.js |
| revOpen | 15185 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15204 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15205 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15207 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15212 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15222 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15225 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15238 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15272 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15279 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15287 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15307 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15317 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15321 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15376 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15378 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15516 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15543 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15623 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15767 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15799 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15812 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15828 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15829 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15831 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15843 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15856 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15863 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15867 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15878 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16084 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16101 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16267 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16285 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16288 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16312 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16332 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16339 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16364 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16377 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16443 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16557 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16592 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16605 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16635 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16657 | 1 | — | 0260-volume.js |
| shapeTo3d | 16659 | 7 | — | 0260-volume.js |
| buildVolume3d | 16666 | 143 | — | 0260-volume.js |
| volumeAuto | 16811 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16823 | 6 | — | 0260-volume.js |
| drawSphere | 16831 | 25 | — | 0260-volume.js |
| clearVolume | 16857 | 8 | — | 0260-volume.js |
| setVolumeShade | 16867 | 15 | — | 0260-volume.js |
| solidNow | 16890 | 7 | — | 0260-volume.js |
| showSolidValues | 16897 | 17 | — | 0260-volume.js |
| solidRefresh | 16915 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16920 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16927 | 30 | — | 0260-volume.js |
| volumeSetup | 16958 | 10 | — | 0260-volume.js |
| realRegion | 16978 | 9 | — | 0260-volume.js |
| findRealRegion | 16987 | 58 | — | 0260-volume.js |
| signChanges | 17046 | 9 | — | 0260-volume.js |
| polar | 17055 | 1 | — | 0260-volume.js |
| regionExpr | 17058 | 6 | — | 0260-volume.js |
| regionNumeric | 17066 | 10 | — | 0260-volume.js |
| regionDigits | 17077 | 1 | — | 0260-volume.js |
| regionExact | 17083 | 1 | — | 0260-volume.js |
| regionIntegral | 17086 | 9 | — | 0260-volume.js |
| aboutValue | 17096 | 1 | — | 0260-volume.js |
| computeVolume | 17099 | 32 | — | 0260-volume.js |
| encOffer | 17134 | 9 | — | 0260-volume.js |
| computeSurface | 17145 | 64 | — | 0260-volume.js |
| encD | 17232 | 1 | — | 0260-volume.js |
| encGrid | 17234 | 5 | — | 0260-volume.js |
| encParts | 17240 | 22 | — | 0260-volume.js |
| encEdge | 17264 | 14 | — | 0260-volume.js |
| nearSimples | 17279 | 12 | — | 0260-volume.js |
| nearSimple | 17291 | 1 | — | 0260-volume.js |
| shiftSq | 17293 | 1 | — | 0260-volume.js |
| encValues | 17295 | 1 | — | 0260-volume.js |
| encRound | 17297 | 39 | — | 0260-volume.js |
| encRect | 17338 | 33 | — | 0260-volume.js |
| encSum | 17373 | 28 | — | 0260-volume.js |
| encNumeric | 17403 | 6 | — | 0260-volume.js |
| encText | 17410 | 12 | — | 0260-volume.js |
| encExpr | 17424 | 13 | — | 0260-volume.js |
| encIntegral | 17439 | 20 | — | 0260-volume.js |
| encRegion | 17462 | 34 | — | 0260-volume.js |
| computeEnclosed | 17497 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17587 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17588 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17602 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17619 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17621 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17720 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17792 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17809 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17809 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17811 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17818 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17833 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17841 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17847 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17881 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17891 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17903 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17987 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17993 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18011 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18084 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18086 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18095 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18120 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18151 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18217 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18237 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18250 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18261 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18262 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18268 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18318 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18319 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18325 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18349 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18358 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18389 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18396 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18399 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18406 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18424 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18428 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18451 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18458 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18463 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18464 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18644 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18657 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18707 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18715 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18731 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18765 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18783 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18784 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18791 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18797 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18809 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18814 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18829 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18848 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18869 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18919 | 10 | — | 0290-3d-plot-1.js |
| labText | 18930 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18933 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18934 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18945 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18960 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18965 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18984 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18999 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19028 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19030 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19032 | 1 | — | 0290-3d-plot-1.js |
| digits | 19034 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19044 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19048 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19055 | 29 | — | 0290-3d-plot-1.js |
| digText | 19085 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19094 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19096 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19098 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19102 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19114 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19194 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19203 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19219 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19226 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19395 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19422 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19451 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19472 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19484 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19497 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19510 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19570 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19573 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19602 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19680 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19711 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19753 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19799 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19806 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19812 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19821 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19826 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19832 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19833 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19834 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19838 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19839 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19840 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19848 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19900 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19924 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19981 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20011 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20042 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20066 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20073 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20128 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20135 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20346 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20365 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20408 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20411 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20412 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20414 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20418 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20424 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20539 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20587 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20607 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20742 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20755 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20812 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20933 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21098 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21141 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21341 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21362 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21364 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21375 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21394 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21425 | 1 | — | 0310-3d-plot-3.js |
| pp | 21427 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21430 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21437 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21447 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21454 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21492 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21532 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21540 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21547 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21577 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21579 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21586 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21603 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21617 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21692 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21807 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21877 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21906 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21959 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21984 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22043 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22055 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22307 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22311 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23094 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23107 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23128 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23159 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23379 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23380 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23382 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23391 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23392 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23394 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23397 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23398 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23404 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23415 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23416 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23429 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23462 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23474 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23494 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23517 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23541 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23562 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23577 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23597 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23622 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23632 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23655 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23684 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24208 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24214 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24216 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24235 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24293 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24297 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24303 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24311 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24323 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24525 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24528 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24531 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24532 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24533 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24559 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24566 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24578 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24587 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24607 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24630 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24636 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24640 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24659 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24697 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24741 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24775 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24777 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24778 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24784 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24786 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24798 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24811 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24823 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24834 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24853 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24866 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24888 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24895 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24907 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24912 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24957 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24985 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25000 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25037 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25105 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25316 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25341 | 14 | — | 0380-user-definitions.js |
| noteNames | 25356 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25372 | 26 | — | 0380-user-definitions.js |
| renameDef | 25402 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25411 | 1 | — | 0380-user-definitions.js |
| openDefs | 25412 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25559 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25567 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25586 | 9 | — | 0390-exchange-rates.js |
| openRates | 25595 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25629 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25639 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25640 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25649 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25660 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25670 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25714 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25734 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25745 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25758 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25771 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25772 | 28 | — | 0400-history-search-selection.js |
| selKey | 25805 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25806 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25830 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25855 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25863 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25891 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25899 | 12 | — | 0400-history-search-selection.js |
| selMore | 25911 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25984 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25989 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26001 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26002 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26018 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26027 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26052 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26077 | 12 | — | 0410-memory-keys.js |
| showMemory | 26089 | 6 | — | 0410-memory-keys.js |
| memOp | 26101 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26118 | 3 | — | 0410-memory-keys.js |
| memAdd | 26121 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26171 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26188 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26198 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26204 | 5 | — | 0420-what-is-new.js |
| closeNews | 26211 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26212 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26257 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26280 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26281 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26284 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26295 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26297 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26326 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26336 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26341 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26350 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26400 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26402 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26418 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26427 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26436 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26454 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26476 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26494 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26503 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26520 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26523 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26529 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26538 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26548 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26559 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26582 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26603 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26604 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26618 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26624 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26630 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26645 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26749 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26756 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26784 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26790 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26799 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26806 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26815 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26820 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26825 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26826 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26827 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26836 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26841 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26852 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26859 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26883 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26886 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26903 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26934 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26941 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26944 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26947 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26951 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26962 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26981 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27196 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27214 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27216 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27224 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27227 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27236 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27243 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27250 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27278 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27279 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27283 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27295 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27309 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27371 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27404 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27493 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27506 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27539 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27602 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27604 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27640 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27647 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27649 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27650 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27652 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27652 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27653 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27655 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27657 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27658 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27661 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27665 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27665 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27667 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27668 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27669 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27671 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27673 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27686 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27692 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27695 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27696 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27700 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27761 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27771 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27781 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27884 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27959 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28009 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28082 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28122 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28127 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28133 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28191 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28200 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28228 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28274 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28293 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28299 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28305 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28351 | 1 | — | 0450-conversion.js |
| fuelFrom | 28352 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28355 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28374 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28376 | 5 | — | 0460-statistics-1.js |
| statNum | 28382 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28397 | 5 | — | 0460-statistics-1.js |
| statVal | 28406 | 4 | — | 0460-statistics-1.js |
| statPlain | 28418 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28429 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28441 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28453 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28466 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28473 | 4 | — | 0460-statistics-1.js |
| statMedian | 28483 | 1 | — | 0460-statistics-1.js |
| statSum | 28487 | 5 | — | 0460-statistics-1.js |
| statOne | 28493 | 17 | — | 0460-statistics-1.js |
| allSame | 28513 | 1 | — | 0460-statistics-1.js |
| statLine | 28516 | 17 | — | 0460-statistics-1.js |
| statR2 | 28535 | 10 | — | 0460-statistics-1.js |
| statModels | 28546 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28665 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28675 | 14 | — | 0460-statistics-1.js |
| slipKey | 28717 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28719 | 155 | — | 0460-statistics-1.js |
| importDecode | 28889 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28906 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28927 | 7 | — | 0460-statistics-1.js |
| importParse | 28935 | 33 | — | 0460-statistics-1.js |
| importFailText | 28968 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28979 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28994 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29069 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29093 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29099 | 2 | — | 0460-statistics-1.js |
| noteWord | 29102 | 1 | — | 0460-statistics-1.js |
| noteUses | 29104 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29118 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29781 | 9 | — | 0460-statistics-1.js |
| DISTS | 29791 | 7 | — | 0460-statistics-1.js |
| distCheck | 29800 | 7 | — | 0460-statistics-1.js |
| distPdf | 29808 | 14 | — | 0460-statistics-1.js |
| distMoments | 29843 | 7 | — | 0470-statistics-2.js |
| distRange | 29850 | 8 | — | 0470-statistics-2.js |
| distExpr | 29864 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29881 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29924 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29952 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29968 | 8 | — | 0470-statistics-2.js |
| tickNum | 29976 | 1 | — | 0470-statistics-2.js |
| binStep | 29980 | 10 | — | 0470-statistics-2.js |
| statPoly | 29991 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30012 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30014 | 1 | — | 0470-statistics-2.js |
| statsNow | 30020 | 1 | — | 0470-statistics-2.js |
| statsWith | 30027 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30039 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30062 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30076 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30813 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31178 | 1 | — | 0480-tools-1.js |
| toolMatches | 31179 | 6 | — | 0480-tools-1.js |
| toolTexts | 31190 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31203 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31212 | 4 | — | 0480-tools-1.js |
| toolMoment | 31221 | 1 | — | 0480-tools-1.js |
| toolCopy | 31222 | 1 | — | 0480-tools-1.js |
| toolKeep | 31223 | 1 | — | 0480-tools-1.js |
| toolMemo | 31225 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31226 | 1 | — | 0480-tools-1.js |
| itApi | 31227 | 8 | — | 0480-tools-1.js |
| loadCAD | 31236 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31242 | 4 | — | 0480-tools-1.js |
| cadApi | 31246 | 12 | — | 0480-tools-1.js |
| openCAD | 31258 | 4 | — | 0480-tools-1.js |
| pickCad | 31264 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31289 | 8 | — | 0480-tools-1.js |
| cadArrived | 31297 | 26 | — | 0480-tools-1.js |
| loadAR | 31324 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31327 | 4 | — | 0480-tools-1.js |
| arApi | 31333 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31340 | 3 | — | 0480-tools-1.js |
| loadTech | 31346 | 4 | — | 0480-tools-1.js |
| jsonOf | 31350 | 1 | — | 0480-tools-1.js |
| techApi | 31351 | 23 | — | 0480-tools-1.js |
| openTech | 31374 | 3 | — | 0480-tools-1.js |
| addToolLine | 31379 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31392 | 1 | — | 0480-tools-1.js |
| itKindOf | 31397 | 15 | — | 0480-tools-1.js |
| itWork | 31412 | 4 | — | 0480-tools-1.js |
| itPreview | 31417 | 8 | — | 0480-tools-1.js |
| itCommit | 31426 | 8 | — | 0480-tools-1.js |
| updateItBand | 31437 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31453 | 3 | — | 0480-tools-1.js |
| useTool | 31456 | 11 | — | 0480-tools-1.js |
| toolRow | 31467 | 5 | — | 0480-tools-1.js |
| openTools | 31472 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31515 | 2 | — | 0480-tools-1.js |
| PV | 31518 | 23 | — | 0480-tools-1.js |
| PHYS | 31543 | 144 | — | 0480-tools-1.js |
| sigDigits | 31688 | 8 | — | 0480-tools-1.js |
| sigRound | 31698 | 13 | — | 0480-tools-1.js |
| unitShow | 31712 | 1 | — | 0480-tools-1.js |
| supNum | 31713 | 1 | — | 0480-tools-1.js |
| unitDim | 31716 | 8 | — | 0480-tools-1.js |
| physValue | 31726 | 11 | — | 0480-tools-1.js |
| physParse | 31738 | 6 | — | 0480-tools-1.js |
| physSolve | 31745 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31785 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31984 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31985 | 1 | — | 0480-tools-1.js |
| prRng | 31988 | 5 | — | 0480-tools-1.js |
| prGcd | 31993 | 1 | — | 0480-tools-1.js |
| prQ | 31994 | 1 | — | 0480-tools-1.js |
| prQtext | 31995 | 1 | — | 0480-tools-1.js |
| prPoly | 31998 | 9 | — | 0480-tools-1.js |
| prMake | 32008 | 75 | — | 0480-tools-1.js |
| prSteps | 32084 | 1 | — | 0480-tools-1.js |
| prAsk | 32085 | 6 | — | 0480-tools-1.js |
| prAnswer | 32092 | 8 | — | 0480-tools-1.js |
| prParts | 32101 | 7 | — | 0480-tools-1.js |
| prJudge | 32109 | 23 | — | 0480-tools-1.js |
| prHint | 32133 | 11 | — | 0480-tools-1.js |
| prRedo | 32144 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32145 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32146 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32150 | 2 | — | 0480-tools-1.js |
| prIsIT | 32152 | 1 | — | 0480-tools-1.js |
| prSub | 32153 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32154 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32155 | 76 | — | 0480-tools-1.js |
| prAskIT | 32231 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32257 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32269 | 18 | — | 0480-tools-1.js |
| prHintIT | 32288 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32316 | 32 | — | 0480-tools-1.js |
| itGoName | 32464 | 6 | — | 0490-tools-2.js |
| itGo | 32470 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32475 | 23 | — | 0490-tools-2.js |
| openITIndex | 32498 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32512 | 13 | — | 0490-tools-2.js |
| prPrint | 32525 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32535 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32645 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32729 | 1 | — | 0490-tools-2.js |
| cardOf | 32738 | 1 | — | 0490-tools-2.js |
| levelName | 32739 | 1 | — | 0490-tools-2.js |
| openLearn | 32740 | 30 | — | 0490-tools-2.js |
| cardGraph | 32771 | 34 | — | 0490-tools-2.js |
| cardExample | 32808 | 18 | — | 0490-tools-2.js |
| cardSection | 32826 | 1 | — | 0490-tools-2.js |
| symLearned | 32843 | 1 | — | 0490-tools-2.js |
| symDictInto | 32844 | 26 | — | 0490-tools-2.js |
| symExample | 32872 | 5 | — | 0490-tools-2.js |
| symSlider | 32878 | 25 | — | 0490-tools-2.js |
| openSymCard | 32904 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32931 | 33 | — | 0490-tools-2.js |
| openCard | 32965 | 34 | — | 0490-tools-2.js |
| autoArgs | 33000 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33010 | 27 | — | 0490-tools-2.js |
| keyWhere | 33041 | 8 | — | 0490-tools-2.js |
| howShown | 33049 | 1 | — | 0490-tools-2.js |
| howGo | 33050 | 1 | — | 0490-tools-2.js |
| howRow | 33051 | 9 | — | 0490-tools-2.js |
| cardForLine | 33061 | 24 | — | 0490-tools-2.js |
| cardKeys | 33086 | 1 | — | 0490-tools-2.js |
| cardHow | 33091 | 7 | — | 0490-tools-2.js |
| lsE | 33099 | 1 | — | 0490-tools-2.js |
| lsS | 33100 | 1 | — | 0490-tools-2.js |
| lessonFill | 33111 | 10 | — | 0490-tools-2.js |
| prHow | 33122 | 1 | — | 0490-tools-2.js |
| unitSheet | 33125 | 10 | — | 0490-tools-2.js |
| newestLine | 33138 | 1 | — | 0490-tools-2.js |
| openToolId | 33139 | 1 | — | 0490-tools-2.js |
| open3dTry | 33140 | 7 | — | 0490-tools-2.js |
| needLine | 33147 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33148 | 36 | — | 0490-tools-2.js |
| openAppCard | 33184 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33203 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33208 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33216 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33228 | 8 | — | 0500-lists.js |
| openLists | 33236 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33246 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33305 | 2 | — | 0510-result-actions.js |
| copyActs | 33307 | 1 | — | 0510-result-actions.js |
| valueSheet | 33308 | 6 | — | 0510-result-actions.js |
| resultSheet | 33316 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33330 | 7 | — | 0510-result-actions.js |
| keepResult | 33342 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33509 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33711 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33747 | 10 | — | 0520-settings.js |
| fitBar | 33763 | 8 | — | 0520-settings.js |
| fitEntry | 33781 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33797 | 10 | — | 0520-settings.js |
| precisionSheet | 33808 | 14 | — | 0520-settings.js |
| cycle | 33822 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33848 | 5 | — | 0530-about.js |
| shareApp | 33854 | 6 | — | 0530-about.js |
| sendFeedback | 33862 | 9 | — | 0530-about.js |
| openAbout | 33871 | 51 | — | 0530-about.js |
| loadLicenses | 33923 | 10 | — | 0530-about.js |
| openLicenses | 33933 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33963 | 1 | — | 0540-pro.js |
| proPrompt | 33969 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34006 | 5 | — | 0540-pro.js |
| openTerms | 34014 | 1 | — | 0540-pro.js |
| cautionLine | 34020 | 4 | — | 0540-pro.js |
| joinSentences | 34025 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34030 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34042 | 1 | — | 0540-pro.js |
| PRO_LINE | 34044 | 24 | — | 0540-pro.js |
| PRO_INFO | 34069 | 32 | — | 0540-pro.js |
| proFeatures | 34105 | 7 | — | 0540-pro.js |
| proIco | 34135 | 6 | — | 0540-pro.js |
| freeFeatures | 34142 | 6 | — | 0540-pro.js |
| openPro | 34148 | 7 | — | 0540-pro.js |
| proStrip | 34159 | 18 | — | 0540-pro.js |
| fillPro | 34177 | 78 | — | 0540-pro.js |
| buyPro | 34255 | 4 | — | 0540-pro.js |
| restorePro | 34259 | 5 | — | 0540-pro.js |
| proChanged | 34265 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34281 | 30 | — | 0550-export.js |
| plainNumber | 34316 | 4 | — | 0550-export.js |
| clearHistImport | 34328 | 4 | histImport | 0550-export.js |
| importHistory | 34332 | 6 | histImport | 0550-export.js |
| csvContext | 34353 | 6 | — | 0550-export.js |
| readContext | 34359 | 13 | — | 0550-export.js |
| mapSnapshot | 34372 | 1 | — | 0550-export.js |
| fitFormOk | 34377 | 1 | — | 0550-export.js |
| histArith | 34383 | 28 | — | 0550-export.js |
| histValueOk | 34411 | 1 | — | 0550-export.js |
| histDec | 34419 | 1 | — | 0550-export.js |
| histKindCell | 34427 | 1 | — | 0550-export.js |
| histValueCell | 34434 | 1 | — | 0550-export.js |
| histSolFits | 34437 | 9 | — | 0550-export.js |
| histValueFits | 34449 | 21 | — | 0550-export.js |
| histToolFromFile | 34474 | 15 | — | 0550-export.js |
| histKeyExpr | 34490 | 1 | — | 0550-export.js |
| histFromComma | 34492 | 7 | — | 0550-export.js |
| histFromFile | 34503 | 6 | — | 0550-export.js |
| histExprFromFile | 34512 | 4 | — | 0550-export.js |
| histMinute | 34518 | 1 | — | 0550-export.js |
| histFileSame | 34531 | 23 | — | 0550-export.js |
| histAnswerKey | 34557 | 6 | — | 0550-export.js |
| histSameLine | 34566 | 2 | — | 0550-export.js |
| renumberRead | 34572 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34587 | 6 | — | 0550-export.js |
| parseHistoryFile | 34594 | 91 | — | 0550-export.js |
| histCsvKey | 34710 | 1 | — | 0550-export.js |
| readHistoryFile | 34719 | 85 | histPinned | 0550-export.js |
| historyFileText | 34808 | 1 | — | 0550-export.js |
| exportHistory | 34811 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34842 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34847 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34855 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34865 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34871 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34880 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34898 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34928 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34951 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34958 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34993 | 7 | — | 0570-back-pause.js |
| resetKeys | 35004 | 5 | — | 0570-back-pause.js |
| resetSheet | 35009 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35034 | 12 | — | 0570-back-pause.js |
| undoReady | 35048 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35052 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35054 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35057 | 7 | — | 0570-back-pause.js |
| resetAll | 35064 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35094 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35100 | 10 | — | 0570-back-pause.js |
| resetUndo | 35110 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35170 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35179 | 4 | — | 0570-back-pause.js |
| plainObj | 35183 | 1 | — | 0570-back-pause.js |
| keptInner | 35185 | 1 | — | 0570-back-pause.js |
| nameOk | 35187 | 1 | — | 0570-back-pause.js |
| textOk | 35188 | 1 | — | 0570-back-pause.js |
| defVarOk | 35189 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35190 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35193 | 2 | — | 0570-back-pause.js |
| backupValue | 35196 | 53 | — | 0570-back-pause.js |
| backupCheck | 35252 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35301 | 4 | — | 0570-back-pause.js |
| utf8Size | 35326 | 10 | — | 0570-back-pause.js |
| megabytes | 35336 | 1 | — | 0570-back-pause.js |
| groupedInt | 35337 | 1 | — | 0570-back-pause.js |
| backupOver | 35339 | 35 | — | 0570-back-pause.js |
| backupData | 35375 | 23 | — | 0570-back-pause.js |
| backupExport | 35398 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35435 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35449 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35467 | 13 | — | 0570-back-pause.js |
| backupArrived | 35481 | 7 | — | 0570-back-pause.js |
| backupSheet | 35489 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35519 | 12 | — | 0570-back-pause.js |
| backupApply | 35531 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35579 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35580 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35613 | 3 | — | 0580-boot.js |
| activeSkin | 35616 | 1 | — | 0580-boot.js |
| skinFace | 35618 | 6 | — | 0580-boot.js |
| openSettingAt | 35625 | 8 | — | 0580-boot.js |
| openThemes | 35634 | 5 | — | 0580-boot.js |
| closeSkinTip | 35644 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35645 | 21 | skinTip | 0580-boot.js |
| tellBars | 35669 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35679 | 7 | — | 0580-boot.js |
| addKeyHint | 35687 | 4 | — | 0580-boot.js |
| syncKeyHints | 35691 | 6 | — | 0580-boot.js |
| fitKeyHints | 35699 | 13 | — | 0580-boot.js |
| applyTheme | 35713 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35744 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35768 | 20 | — | 0580-boot.js |
| chooseLanguage | 35791 | 5 | — | 0580-boot.js |
| langAutoLabel | 35797 | 5 | — | 0580-boot.js |
| langAutoNote | 35802 | 1 | — | 0580-boot.js |
| setLanguage | 35803 | 25 | — | 0580-boot.js |
| boot | 35852 | 28 | — | 0580-boot.js |
| startupMark | 35885 | 8 | — | 0580-boot.js |
| startEngine | 35893 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
