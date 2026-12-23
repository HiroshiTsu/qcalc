# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,730、ページの関数の一番上の関数 1,605、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22905 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30714 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29743 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24291 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5203 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22649 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27601 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25719 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34223 | 205 | settings | 0520-settings.js |
| openPlot | 13537 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16455 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24936 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21735 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32472 | 193 | tools | 0480-tools-1.js |
| openWhole | 8972 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19049 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31452 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20728 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19815 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16678 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21527 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29343 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11286 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26028 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32226 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17243 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16200 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15954 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14239 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21201 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11448 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1692 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2683 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27835 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1566 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10708 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1699 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2189 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2424 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26201 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8106 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2648 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26329 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29616 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1696 | 46 | 2 | keepLine, releaseKept |
| histSel | 1674 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1701 | 7 | 2 | liveCell, liveCellOff |
| page | 1983 | 7 | 2 | setPage, settingsChanged |
| sugData | 12362 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36358 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1674 | 4 | 2 | closeNews, showNews |
| memory | 1676 | 4 | 2 | memAdd, memOp |
| fromBand | 1702 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 543 | 3 | 2 | ansAgain, ansBack |
| committing | 5180 | 3 | 2 | commit, commitWork |
| stopping | 5180 | 3 | 2 | commit, commitWork |
| skinTip | 36423 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1674 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1701 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1772 | 2 | 2 | autoFold, foldKeys |
| refitT | 762 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 843 | 1 | 2 | openSettings, saveSettings |
| livePending | 1700 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5180 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11821 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12362 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35044 | 1 | 2 | clearHistImport, importHistory |
| S | 811 | 80 | 1 | openSettings |
| NF | 882 | 45 | 1 | applyNumFmt |
| commaMode | 882 | 35 | 1 | applyNumFmt |
| engineReady | 3248 | 11 | 1 | startEngine |
| ansNos | 1583 | 8 | 1 | setAnsNos |
| PRO | 1133 | 6 | 1 | proChanged |
| keysFolded | 2233 | 6 | 1 | foldKeys |
| dualKeys | 2189 | 5 | 1 | applyDualKeys |
| histTouching | 1715 | 4 | 1 | histTouchEnd |
| rpnKeys | 2142 | 4 | 1 | buildKeypad |
| digitsSeen | 27045 | 4 | 1 | digitsMark |
| histReveal | 1705 | 3 | 1 | revealHistLine |
| pinch | 1832 | 3 | 1 | bindPinch |
| engineName | 34557 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 553 | 2 | 1 | setAnsFromPage |
| liveRes | 1700 | 2 | 1 | showPreview |
| progEl | 2361 | 2 | 1 | progBand |
| previewTimer | 3248 | 2 | 1 | exprChanged |
| busyTimer | 5180 | 2 | 1 | commitWork |
| flashTimer | 5477 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 762 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 559 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 740 | 1 | — | 0040-settings.js |
| clampText | 741 | 1 | — | 0040-settings.js |
| textFactor | 742 | 1 | — | 0040-settings.js |
| textScale | 743 | 1 | — | 0040-settings.js |
| histScale | 744 | 1 | — | 0040-settings.js |
| wrapMode | 752 | 1 | — | 0040-settings.js |
| wrapChars | 753 | 1 | — | 0040-settings.js |
| applyWrap | 754 | 5 | — | 0040-settings.js |
| applyTextSize | 763 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 779 | 5 | refitT | 0040-settings.js |
| setTextFactor | 786 | 8 | — | 0040-settings.js |
| saveSettings | 844 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 864 | 4 | — | 0050-number-format.js |
| localeFormat | 871 | 11 | — | 0050-number-format.js |
| groupLike | 889 | 14 | — | 0050-number-format.js |
| applyNumFmt | 904 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 936 | 14 | — | 0050-number-format.js |
| isDigit | 950 | 1 | — | 0050-number-format.js |
| ungroupDots | 956 | 5 | — | 0050-number-format.js |
| toInternal | 961 | 10 | — | 0050-number-format.js |
| basedPoint | 972 | 1 | — | 0050-number-format.js |
| toDisplay | 974 | 8 | — | 0050-number-format.js |
| mathSource | 999 | 13 | — | 0050-number-format.js |
| commaMath | 1013 | 17 | — | 0050-number-format.js |
| decSign | 1031 | 1 | — | 0050-number-format.js |
| digitSpaces | 1043 | 22 | — | 0050-number-format.js |
| groupedRun | 1068 | 11 | — | 0050-number-format.js |
| barsProblem | 1082 | 5 | — | 0050-number-format.js |
| formatProblem | 1088 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1134 | 8 | — | 0060-pro.js |
| proOffered | 1142 | 1 | — | 0060-pro.js |
| hasPro | 1143 | 1 | — | 0060-pro.js |
| proGate | 1214 | 6 | — | 0060-pro.js |
| maxPrecision | 1220 | 1 | — | 0060-pro.js |
| try3dLeft | 1230 | 4 | — | 0060-pro.js |
| can3d | 1234 | 1 | — | 0060-pro.js |
| may3d | 1236 | 1 | — | 0060-pro.js |
| open3dOk | 1238 | 6 | — | 0060-pro.js |
| startTry3d | 1244 | 6 | — | 0060-pro.js |
| endTry3d | 1251 | 7 | — | 0060-pro.js |
| showTry3d | 1258 | 1 | — | 0060-pro.js |
| trycadLeft | 1263 | 1 | — | 0060-pro.js |
| trycadMark | 1267 | 1 | — | 0060-pro.js |
| trycadWasOn | 1268 | 1 | — | 0060-pro.js |
| cadOk | 1269 | 12 | — | 0060-pro.js |
| endTrycad | 1281 | 6 | — | 0060-pro.js |
| left3d | 1289 | 6 | — | 0060-pro.js |
| reviewApi | 1319 | 4 | — | 0060-pro.js |
| reviewRec | 1323 | 1 | — | 0060-pro.js |
| installTime | 1331 | 6 | — | 0060-pro.js |
| reviewWhy | 1338 | 22 | — | 0060-pro.js |
| reviewMoment | 1361 | 6 | — | 0060-pro.js |
| askReview | 1367 | 6 | — | 0060-pro.js |
| reviewNote | 1373 | 1 | — | 0060-pro.js |
| noteUse | 1379 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1384 | 9 | — | 0060-pro.js |
| reviewDone | 1394 | 7 | — | 0060-pro.js |
| decimalsOnly | 1408 | 1 | — | 0060-pro.js |
| optsFor | 1409 | 4 | — | 0060-pro.js |
| addNotes | 1416 | 4 | — | 0060-pro.js |
| exactBeside | 1423 | 4 | — | 0060-pro.js |
| plainerForms | 1427 | 16 | — | 0060-pro.js |
| engineOpts | 1443 | 7 | — | 0060-pro.js |
| timeLimit | 1473 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1491 | 14 | — | 0070-history.js |
| histLineCheck | 1531 | 16 | — | 0070-history.js |
| validAnsNo | 1547 | 1 | — | 0070-history.js |
| histNoOf | 1565 | 1 | — | 0070-history.js |
| numberLines | 1568 | 6 | histNo | 0070-history.js |
| ansSkip | 1582 | 1 | — | 0070-history.js |
| setAnsNos | 1591 | 4 | ansNos | 0070-history.js |
| ansOf | 1597 | 13 | — | 0070-history.js |
| ansFollowHistory | 1612 | 12 | — | 0070-history.js |
| ansNowIndex | 1625 | 6 | — | 0070-history.js |
| toAsk | 1646 | 1 | — | 0070-history.js |
| askUses | 1647 | 16 | — | 0070-history.js |
| saveHistoryNow | 1664 | 1 | — | 0070-history.js |
| trimHistory | 1667 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1726 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1732 | 1 | — | 0080-elements-1.js |
| histUser | 1733 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1734 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1760 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1775 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1786 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1808 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1814 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1833 | 1 | — | 0080-elements-1.js |
| pinchApply | 1836 | 9 | — | 0080-elements-1.js |
| freezeLong | 1849 | 9 | — | 0080-elements-1.js |
| thawLong | 1858 | 1 | — | 0080-elements-1.js |
| bindPinch | 1859 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1969 | 1 | — | 0080-elements-1.js |
| makeKey | 2008 | 44 | — | 0080-elements-1.js |
| bindPress | 2055 | 26 | — | 0080-elements-1.js |
| openVarPop | 2084 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2098 | 1 | — | 0080-elements-1.js |
| symPage | 2102 | 23 | — | 0080-elements-1.js |
| symFields | 2126 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2143 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2191 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2214 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2215 | 12 | — | 0080-elements-1.js |
| foldKeys | 2234 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2250 | 35 | — | 0080-elements-1.js |
| setPage | 2285 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2298 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2311 | 9 | — | 0080-elements-1.js |
| progOn | 2331 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2332 | 4 | — | 0080-elements-1.js |
| progType | 2337 | 7 | — | 0080-elements-1.js |
| progInt | 2345 | 5 | — | 0080-elements-1.js |
| progParts | 2350 | 11 | — | 0080-elements-1.js |
| progBand | 2362 | 10 | progEl | 0080-elements-1.js |
| progSave | 2372 | 1 | — | 0080-elements-1.js |
| rpnClean | 2388 | 9 | — | 0080-elements-1.js |
| rpnItem | 2398 | 8 | — | 0080-elements-1.js |
| rpnLine | 2407 | 1 | — | 0080-elements-1.js |
| rpnFill | 2409 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2416 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2423 | 1 | — | 0080-elements-1.js |
| rpnSave | 2425 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2426 | 1 | — | 0080-elements-1.js |
| rpnKey | 2430 | 7 | — | 0080-elements-1.js |
| rpnArg | 2440 | 14 | — | 0080-elements-1.js |
| rpnWork | 2457 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2467 | 1 | — | 0080-elements-1.js |
| rpnTake | 2468 | 15 | — | 0080-elements-1.js |
| rpnOp | 2483 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2508 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2519 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2530 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2536 | 7 | — | 0080-elements-1.js |
| rpnShown | 2547 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2560 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2591 | 6 | — | 0080-elements-1.js |
| progRefresh | 2598 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2603 | 37 | — | 0080-elements-1.js |
| offerUndo | 2649 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2654 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2672 | 8 | — | 0080-elements-1.js |
| tgt | 2684 | 1 | — | 0080-elements-1.js |
| targetChanged | 2685 | 1 | — | 0080-elements-1.js |
| boxSelected | 2687 | 1 | — | 0080-elements-1.js |
| insert | 2688 | 32 | — | 0080-elements-1.js |
| naturalKey | 2725 | 17 | — | 0080-elements-1.js |
| naturalMove | 2744 | 11 | — | 0080-elements-1.js |
| mlOn | 2762 | 1 | — | 0080-elements-1.js |
| mlSetup | 2773 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2802 | 1 | — | 0080-elements-1.js |
| mlFromField | 2805 | 12 | — | 0080-elements-1.js |
| mlChanged | 2818 | 12 | — | 0080-elements-1.js |
| mlWords | 2831 | 5 | — | 0080-elements-1.js |
| mlTeX | 2841 | 15 | — | 0080-elements-1.js |
| mlInsert | 2857 | 11 | — | 0080-elements-1.js |
| mlAction | 2869 | 9 | — | 0080-elements-1.js |
| action | 2878 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2968 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3086 | 14 | — | 0080-elements-1.js |
| autosize | 3100 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3122 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3129 | 15 | — | 0080-elements-1.js |
| revealX | 3144 | 15 | — | 0080-elements-1.js |
| focusExpr | 3159 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3177 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3210 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3226 | 12 | — | 0090-elements-2.js |
| normalizeField | 3238 | 7 | — | 0090-elements-2.js |
| noteField | 3255 | 9 | — | 0090-elements-2.js |
| stepField | 3264 | 13 | — | 0090-elements-2.js |
| syncTyping | 3279 | 1 | — | 0090-elements-2.js |
| exprChanged | 3280 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3301 | 1 | — | 0090-elements-2.js |
| asRead | 3302 | 1 | — | 0090-elements-2.js |
| treeProblem | 3304 | 16 | — | 0090-elements-2.js |
| isOpen | 3321 | 1 | — | 0090-elements-2.js |
| updateMathView | 3325 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3355 | 8 | — | 0090-elements-2.js |
| mathMarks | 3366 | 9 | — | 0090-elements-2.js |
| naturalSource | 3378 | 8 | — | 0090-elements-2.js |
| revealAt | 3386 | 10 | — | 0090-elements-2.js |
| revealIn | 3397 | 5 | — | 0090-elements-2.js |
| inputNotes | 3434 | 74 | — | 0090-elements-2.js |
| withNotes | 3510 | 10 | — | 0090-elements-2.js |
| previewFor | 3522 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3549 | 9 | — | 0090-elements-2.js |
| previewRefs | 3561 | 9 | — | 0090-elements-2.js |
| runPreview | 3570 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3607 | 16 | — | 0090-elements-2.js |
| shownText | 3624 | 6 | — | 0090-elements-2.js |
| displayResult | 3630 | 6 | — | 0090-elements-2.js |
| copyResultText | 3638 | 5 | — | 0090-elements-2.js |
| latexOf | 3646 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3680 | 20 | — | 0090-elements-2.js |
| ungroupText | 3702 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3708 | 4 | — | 0090-elements-2.js |
| resultText | 3712 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3723 | 40 | — | 0090-elements-2.js |
| supText | 3776 | 1 | — | 0090-elements-2.js |
| topApprox | 3778 | 13 | — | 0090-elements-2.js |
| resultLines | 3792 | 7 | — | 0090-elements-2.js |
| hasUnits | 3800 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3806 | 7 | — | 0090-elements-2.js |
| numberNodes | 3816 | 41 | — | 0090-elements-2.js |
| plainInto | 3858 | 14 | — | 0090-elements-2.js |
| groupText | 3878 | 14 | — | 0090-elements-2.js |
| mathWords | 3896 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3960 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3991 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4028 | 7 | — | 0090-elements-2.js |
| showResult | 4035 | 20 | — | 0090-elements-2.js |
| showReply | 4055 | 1 | — | 0090-elements-2.js |
| fitLines | 4058 | 27 | — | 0090-elements-2.js |
| isMathWord | 4088 | 1 | — | 0090-elements-2.js |
| mathResult | 4091 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4232 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4233 | 6 | — | 0090-elements-2.js |
| localMessage | 4239 | 13 | — | 0090-elements-2.js |
| sayable | 4260 | 1 | — | 0090-elements-2.js |
| POLE | 4261 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4262 | 1 | — | 0090-elements-2.js |
| typedCall | 4264 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4268 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4279 | 1 | — | 0100-giac-1.js |
| casKind | 4283 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4288 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4298 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4299 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4308 | 7 | — | 0100-giac-1.js |
| casHint | 4316 | 13 | — | 0100-giac-1.js |
| casLoad | 4332 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4336 | 9 | — | 0100-giac-1.js |
| casFailText | 4347 | 1 | — | 0100-giac-1.js |
| casPlain | 4354 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4355 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4360 | 6 | — | 0100-giac-1.js |
| casSame | 4368 | 5 | — | 0100-giac-1.js |
| casNum | 4389 | 6 | — | 0100-giac-1.js |
| casClose | 4397 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4402 | 1 | — | 0100-giac-1.js |
| listOf | 4403 | 1 | — | 0100-giac-1.js |
| casCheck | 4404 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4511 | 5 | — | 0100-giac-1.js |
| casDefinite | 4521 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4573 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4603 | 21 | — | 0100-giac-1.js |
| topSplit | 4625 | 9 | — | 0100-giac-1.js |
| casAngled | 4640 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4646 | 12 | — | 0100-giac-1.js |
| casSigned | 4661 | 9 | — | 0100-giac-1.js |
| casTry | 4670 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4805 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4826 | 57 | — | 0100-giac-1.js |
| topArgs | 4884 | 10 | — | 0100-giac-1.js |
| orderNote | 4898 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4901 | 1 | — | 0100-giac-1.js |
| engineForm | 4902 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4903 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4904 | 44 | — | 0100-giac-1.js |
| exactAgain | 4959 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4970 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5007 | 15 | — | 0100-giac-1.js |
| quantityName | 5022 | 1 | — | 0100-giac-1.js |
| dimText | 5024 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5036 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5041 | 25 | — | 0100-giac-1.js |
| showPreview | 5074 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5086 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5087 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5088 | 36 | — | 0100-giac-1.js |
| inchHint | 5127 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5138 | 1 | — | 0100-giac-1.js |
| symbolNote | 5141 | 20 | — | 0100-giac-1.js |
| inchNote | 5161 | 11 | — | 0100-giac-1.js |
| cutMessage | 5173 | 6 | — | 0100-giac-1.js |
| commit | 5191 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5203 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5471 | 1 | — | 0100-giac-1.js |
| keptStale | 5472 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5474 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5478 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5485 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5529 | 19 | — | 0100-giac-1.js |
| releaseKept | 5550 | 31 | kept | 0100-giac-1.js |
| keptCut | 5587 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5635 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5659 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5669 | 16 | — | 0100-giac-1.js |
| definitionMade | 5685 | 30 | — | 0100-giac-1.js |
| setInput | 5715 | 9 | — | 0100-giac-1.js |
| hasAns | 5730 | 1 | — | 0110-giac-2.js |
| ansResolved | 5731 | 13 | — | 0110-giac-2.js |
| ansAgain | 5749 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5773 | 7 | — | 0110-giac-2.js |
| announce | 5805 | 7 | — | 0110-giac-2.js |
| formBoxes | 5838 | 1 | — | 0110-giac-2.js |
| cfRow | 5840 | 1 | — | 0110-giac-2.js |
| cfCol | 5841 | 1 | — | 0110-giac-2.js |
| cfOp | 5842 | 1 | — | 0110-giac-2.js |
| cfBig | 5843 | 1 | — | 0110-giac-2.js |
| cfT | 5844 | 1 | — | 0110-giac-2.js |
| cfLbl | 5845 | 1 | — | 0110-giac-2.js |
| textWidth | 5945 | 1 | — | 0110-giac-2.js |
| cfTeX | 5947 | 1 | — | 0110-giac-2.js |
| renderTeX | 5948 | 4 | — | 0110-giac-2.js |
| scanBox | 5956 | 11 | — | 0110-giac-2.js |
| boxText | 5968 | 5 | — | 0110-giac-2.js |
| isName | 5973 | 1 | — | 0110-giac-2.js |
| asUnknown | 5976 | 5 | — | 0110-giac-2.js |
| formUnknown | 5984 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5986 | 9 | — | 0110-giac-2.js |
| formVar | 5996 | 5 | — | 0110-giac-2.js |
| formValue | 6001 | 10 | — | 0110-giac-2.js |
| eqNames | 6012 | 4 | — | 0110-giac-2.js |
| countEq | 6016 | 1 | — | 0110-giac-2.js |
| formProblems | 6018 | 36 | — | 0110-giac-2.js |
| formMissing | 6055 | 9 | — | 0110-giac-2.js |
| openForm | 6065 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6188 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6250 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6274 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6324 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6328 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6363 | 7 | — | 0110-giac-2.js |
| showCellPos | 6370 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6375 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6403 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6413 | 1 | — | 0110-giac-2.js |
| buildEquations | 6414 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6448 | 2 | — | 0110-giac-2.js |
| removeEquation | 6450 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6461 | 6 | — | 0110-giac-2.js |
| eqSide | 6468 | 5 | — | 0110-giac-2.js |
| solveExpr | 6473 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6487 | 4 | — | 0110-giac-2.js |
| closeForm | 6491 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6503 | 4 | — | 0110-giac-2.js |
| focusBox | 6510 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6519 | 11 | — | 0110-giac-2.js |
| formEnter | 6533 | 17 | — | 0110-giac-2.js |
| formChanged | 6550 | 67 | — | 0110-giac-2.js |
| revealResult | 6621 | 14 | — | 0110-giac-2.js |
| formInsert | 6636 | 17 | — | 0110-giac-2.js |
| formCalculate | 6653 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6686 | 8 | — | 0110-giac-2.js |
| formRestore | 6694 | 8 | — | 0110-giac-2.js |
| formRemember | 6703 | 19 | — | 0110-giac-2.js |
| keepDraft | 6725 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6730 | 5 | — | 0110-giac-2.js |
| formStep | 6736 | 14 | — | 0110-giac-2.js |
| formClear | 6750 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6761 | 23 | — | 0110-giac-2.js |
| matrixCells | 6785 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6795 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6808 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6825 | 11 | — | 0110-giac-2.js |
| pasteValue | 6838 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6846 | 10 | — | 0110-giac-2.js |
| pastedValues | 6857 | 12 | — | 0110-giac-2.js |
| pasteText | 6871 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6877 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6944 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6953 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6982 | 27 | — | 0110-giac-2.js |
| parseBlock | 7009 | 17 | — | 0110-giac-2.js |
| formPaste | 7026 | 42 | — | 0110-giac-2.js |
| splitTop | 7070 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7081 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7124 | 8 | — | 0110-giac-2.js |
| hasX | 7138 | 1 | — | 0110-giac-2.js |
| r6 | 7139 | 1 | — | 0110-giac-2.js |
| eqVars | 7140 | 4 | — | 0110-giac-2.js |
| formGraphable | 7144 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7164 | 11 | — | 0110-giac-2.js |
| around | 7175 | 1 | — | 0110-giac-2.js |
| pairText | 7176 | 1 | — | 0110-giac-2.js |
| formGraph | 7177 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7261 | 11 | — | 0120-giac-3.js |
| plotSystem | 7273 | 15 | — | 0120-giac-3.js |
| matrixRows | 7299 | 15 | — | 0120-giac-3.js |
| graphRoute | 7314 | 32 | — | 0120-giac-3.js |
| graphOf | 7346 | 23 | — | 0120-giac-3.js |
| graphLabel | 7370 | 2 | — | 0120-giac-3.js |
| plottable | 7377 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7386 | 1 | — | 0120-giac-3.js |
| beforeClose | 7388 | 4 | — | 0120-giac-3.js |
| selectBox | 7394 | 17 | — | 0120-giac-3.js |
| firstPart | 7413 | 5 | — | 0120-giac-3.js |
| referenceParts | 7431 | 1 | — | 0120-giac-3.js |
| referenceText | 7432 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7433 | 1 | — | 0120-giac-3.js |
| lineRefs | 7435 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7436 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7458 | 16 | — | 0120-giac-3.js |
| rowValue | 7504 | 7 | — | 0120-giac-3.js |
| insertText | 7514 | 8 | — | 0120-giac-3.js |
| wrapValue | 7522 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7536 | 7 | — | 0120-giac-3.js |
| roundHowText | 7544 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7550 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7575 | 4 | — | 0120-giac-3.js |
| wideDec | 7582 | 1 | — | 0120-giac-3.js |
| withZeros | 7584 | 5 | — | 0120-giac-3.js |
| sureZeros | 7590 | 9 | — | 0120-giac-3.js |
| halfUlp | 7600 | 6 | — | 0120-giac-3.js |
| keptValue | 7613 | 7 | — | 0120-giac-3.js |
| applyUnc | 7622 | 12 | — | 0120-giac-3.js |
| settlePM | 7638 | 1 | — | 0120-giac-3.js |
| settleUnc | 7643 | 22 | — | 0120-giac-3.js |
| pmRight | 7682 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7683 | 1 | — | 0120-giac-3.js |
| lossKind | 7684 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7699 | 1 | — | 0120-giac-3.js |
| lossFound | 7702 | 17 | — | 0120-giac-3.js |
| settleLoss | 7721 | 31 | — | 0120-giac-3.js |
| lossPreview | 7754 | 6 | — | 0120-giac-3.js |
| decParts | 7762 | 6 | — | 0120-giac-3.js |
| sigDigits | 7769 | 1 | — | 0120-giac-3.js |
| roundSig | 7771 | 12 | — | 0120-giac-3.js |
| decAgree | 7784 | 7 | — | 0120-giac-3.js |
| curPrecision | 7792 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7796 | 1 | — | 0120-giac-3.js |
| ansBack | 7812 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7830 | 1 | — | 0120-giac-3.js |
| bigGet | 7836 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7839 | 1 | — | 0120-giac-3.js |
| bigTried | 7840 | 1 | — | 0120-giac-3.js |
| hpGet | 7841 | 1 | — | 0120-giac-3.js |
| selUnc | 7845 | 5 | — | 0120-giac-3.js |
| lineUsable | 7851 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7853 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7857 | 5 | — | 0120-giac-3.js |
| refApprox | 7863 | 12 | — | 0120-giac-3.js |
| refineRefs | 7879 | 31 | — | 0120-giac-3.js |
| askExact | 7916 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7924 | 10 | — | 0120-giac-3.js |
| knowSure | 7936 | 26 | — | 0120-giac-3.js |
| sureRefs | 7963 | 1 | — | 0120-giac-3.js |
| lineAgain | 7969 | 1 | — | 0120-giac-3.js |
| bigExact | 7970 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8012 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8024 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8030 | 4 | — | 0120-giac-3.js |
| insertResult | 8035 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8073 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8082 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8084 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8090 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8091 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8099 | 1 | — | 0120-giac-3.js |
| renderHistory | 8107 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8146 | 4 | — | 0120-giac-3.js |
| drawOlder | 8150 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8165 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8169 | 12 | — | 0120-giac-3.js |
| historyItem | 8182 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8245 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8271 | 16 | — | 0120-giac-3.js |
| oneItems | 8293 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8294 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8295 | 11 | — | 0120-giac-3.js |
| oneLines | 8306 | 14 | — | 0120-giac-3.js |
| edgeFade | 8322 | 6 | — | 0120-giac-3.js |
| fadeSel | 8332 | 1 | — | 0120-giac-3.js |
| fadesIn | 8333 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8346 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8355 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8381 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8432 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8433 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8441 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8475 | 92 | — | 0120-giac-3.js |
| functionOfX | 8570 | 8 | — | 0120-giac-3.js |
| outerParens | 8579 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8598 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8657 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8667 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8677 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8690 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8694 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8706 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8719 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8722 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8742 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8748 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8749 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8756 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8785 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8786 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8790 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8810 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8925 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8972 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9161 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9226 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9258 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9279 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10393 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10407 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10410 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10416 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10417 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10434 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10438 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10439 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10451 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10462 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10524 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10563 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10692 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10734 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10741 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10742 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10754 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10755 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10756 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10757 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10763 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10789 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10797 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10863 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10905 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10914 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10923 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10932 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10942 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10956 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10972 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10977 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10989 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10990 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10992 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10995 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11002 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11014 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11015 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11017 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11026 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11041 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11052 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11053 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11070 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11086 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11101 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11115 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11116 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11118 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11166 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11184 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11192 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11213 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11214 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11225 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11238 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11272 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11286 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11440 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11449 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11467 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11476 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11497 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11503 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11524 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11530 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11540 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11555 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11587 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11592 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11631 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11660 | 17 | — | 0150-a-line-of-the.js |
| panel | 11679 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11724 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11793 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11801 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11822 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11827 | 14 | — | 0160-examples.js |
| runStarter | 11841 | 6 | nextOpts | 0160-examples.js |
| useExample | 11991 | 5 | — | 0160-examples.js |
| openExamples | 11996 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12030 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12065 | 7 | — | 0170-catalogs.js |
| catName | 12109 | 1 | — | 0170-catalogs.js |
| openCatalog | 12228 | 73 | — | 0170-catalogs.js |
| catalogRow | 12301 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12335 | 11 | — | 0170-catalogs.js |
| useItem | 12346 | 5 | — | 0170-catalogs.js |
| unitText | 12388 | 5 | — | 0170-catalogs.js |
| loadSugData | 12393 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12400 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12428 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12444 | 15 | — | 0170-catalogs.js |
| unitsIn | 12461 | 14 | — | 0170-catalogs.js |
| unitNote | 12475 | 1 | — | 0170-catalogs.js |
| conversionChips | 12510 | 13 | — | 0170-catalogs.js |
| nameChips | 12525 | 40 | — | 0170-catalogs.js |
| unitCategory | 12566 | 4 | — | 0170-catalogs.js |
| showSuggest | 12570 | 11 | — | 0170-catalogs.js |
| applySuggest | 12582 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12603 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12645 | 62 | — | 0170-catalogs.js |
| argContext | 12712 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12730 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12766 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12794 | 1 | — | 0180-plot.js |
| topParts | 12796 | 12 | — | 0180-plot.js |
| topEquals | 12809 | 9 | — | 0180-plot.js |
| lineItems | 12821 | 28 | — | 0180-plot.js |
| equal2dKey | 12853 | 1 | — | 0180-plot.js |
| equal2dFor | 12854 | 9 | — | 0180-plot.js |
| plotItems | 12863 | 7 | — | 0180-plot.js |
| itemDefines | 12873 | 1 | — | 0180-plot.js |
| boxKind | 12887 | 1 | — | 0180-plot.js |
| tRange | 12889 | 1 | — | 0180-plot.js |
| sampleCurve | 12891 | 27 | — | 0180-plot.js |
| marchCells | 12920 | 48 | — | 0180-plot.js |
| gridAxis | 12968 | 1 | — | 0180-plot.js |
| computeImplicit | 12970 | 50 | — | 0180-plot.js |
| implicitWindow | 13021 | 8 | — | 0180-plot.js |
| shownExpr | 13032 | 1 | — | 0180-plot.js |
| setItems | 13033 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13073 | 1 | — | 0190-sliders.js |
| sliderLetters | 13075 | 10 | — | 0190-sliders.js |
| withSliders | 13086 | 7 | — | 0190-sliders.js |
| sliderOf | 13096 | 9 | — | 0190-sliders.js |
| sliderSet | 13105 | 5 | — | 0190-sliders.js |
| sliderValues | 13110 | 5 | — | 0190-sliders.js |
| sliderShown | 13115 | 1 | — | 0190-sliders.js |
| sliderBox | 13118 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13244 | 22 | — | 0190-sliders.js |
| sliderGif | 13268 | 39 | — | 0190-sliders.js |
| frameWithBand | 13308 | 12 | — | 0190-sliders.js |
| closedCurve | 13322 | 6 | — | 0190-sliders.js |
| selfCrossings | 13334 | 35 | — | 0190-sliders.js |
| crossesItself | 13369 | 38 | — | 0190-sliders.js |
| overlapShare | 13410 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13446 | 1 | — | 0190-sliders.js |
| curveValue | 13447 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13463 | 23 | — | 0190-sliders.js |
| computeCurves | 13486 | 12 | — | 0190-sliders.js |
| curvesBox | 13499 | 8 | — | 0190-sliders.js |
| drawCurves | 13507 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13527 | 10 | — | 0190-sliders.js |
| openPlot | 13537 | 204 | — | 0190-sliders.js |
| openPlotWith | 13749 | 30 | — | 0190-sliders.js |
| askEngine | 13785 | 4 | — | 0190-sliders.js |
| numValue | 13793 | 5 | — | 0190-sliders.js |
| exactText | 13799 | 4 | — | 0190-sliders.js |
| withoutC | 13806 | 8 | — | 0190-sliders.js |
| applyPending | 13815 | 45 | — | 0190-sliders.js |
| compute | 13860 | 98 | — | 0190-sliders.js |
| autoView | 13958 | 50 | — | 0190-sliders.js |
| ctlRoom | 14009 | 4 | — | 0190-sliders.js |
| withoutRoom | 14014 | 5 | — | 0190-sliders.js |
| gifRoom | 14020 | 5 | — | 0190-sliders.js |
| niceStep | 14025 | 6 | — | 0190-sliders.js |
| engineNum | 14032 | 3 | — | 0190-sliders.js |
| fmt | 14036 | 7 | — | 0190-sliders.js |
| gridValues | 14045 | 8 | — | 0190-sliders.js |
| viewOk | 14054 | 4 | — | 0190-sliders.js |
| draw | 14058 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14169 | 27 | — | 0190-sliders.js |
| shortValue | 14198 | 10 | — | 0190-sliders.js |
| zoom | 14208 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14239 | 134 | — | 0190-sliders.js |
| showPoint | 14373 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14399 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14447 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14448 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14453 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14469 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14473 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14474 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14489 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14518 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14528 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14549 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14601 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14606 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14612 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14623 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14634 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14645 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14670 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14685 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14706 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14713 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14720 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14739 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14757 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14759 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14772 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14799 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14801 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14806 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14819 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14827 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14829 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14848 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14871 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14877 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14885 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14904 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14935 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14947 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14960 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14962 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14967 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14973 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14974 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14976 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14977 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14984 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 15002 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15029 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15097 | 62 | — | 0230-area.js |
| syncAreaBox | 15160 | 8 | — | 0230-area.js |
| setAreaOpen | 15170 | 11 | — | 0230-area.js |
| revToggled | 15183 | 11 | — | 0230-area.js |
| revFailed | 15202 | 6 | — | 0230-area.js |
| revLit | 15208 | 1 | — | 0230-area.js |
| revTo3d | 15209 | 25 | — | 0230-area.js |
| revHint | 15236 | 13 | — | 0230-area.js |
| revReady | 15251 | 7 | — | 0230-area.js |
| buildShapes | 15262 | 27 | — | 0230-area.js |
| buildShapes2d | 15289 | 1 | — | 0230-area.js |
| drawShape2d | 15292 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15303 | 23 | — | 0230-area.js |
| areaG | 15326 | 1 | — | 0230-area.js |
| areaTyped | 15330 | 1 | — | 0230-area.js |
| areaPairChanged | 15331 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15403 | 16 | — | 0230-area.js |
| findCrossings | 15423 | 34 | — | 0230-area.js |
| crossingsOver | 15460 | 12 | — | 0230-area.js |
| niceNumber | 15474 | 14 | — | 0230-area.js |
| short | 15488 | 1 | — | 0230-area.js |
| numberPart | 15490 | 4 | — | 0230-area.js |
| splitRoots | 15495 | 8 | — | 0230-area.js |
| computeArea | 15506 | 11 | — | 0230-area.js |
| areaKey | 15518 | 4 | — | 0230-area.js |
| showAreaMode | 15522 | 7 | — | 0230-area.js |
| setAreaMode | 15529 | 11 | — | 0230-area.js |
| revealArea | 15541 | 9 | — | 0230-area.js |
| computeAreaOnly | 15551 | 75 | — | 0230-area.js |
| seriesY | 15628 | 11 | — | 0230-area.js |
| drawArea | 15639 | 88 | — | 0230-area.js |
| fmtK | 15728 | 5 | — | 0230-area.js |
| revState | 15734 | 4 | — | 0230-area.js |
| revUndoable | 15738 | 12 | — | 0230-area.js |
| revRestore | 15750 | 7 | — | 0230-area.js |
| revOpen | 15758 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15777 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15778 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15780 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15785 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15797 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15800 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15814 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15848 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15855 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15863 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15883 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15893 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15897 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15952 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15954 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16092 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16119 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16200 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16344 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16376 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16389 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16405 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16406 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16408 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16420 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16433 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16440 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16444 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16455 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16661 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16678 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16844 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16862 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16865 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16889 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16909 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16916 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16941 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16954 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17020 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17134 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17169 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17182 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17212 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17234 | 1 | — | 0260-volume.js |
| shapeTo3d | 17236 | 7 | — | 0260-volume.js |
| buildVolume3d | 17243 | 143 | — | 0260-volume.js |
| volumeAuto | 17388 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17400 | 6 | — | 0260-volume.js |
| drawSphere | 17408 | 25 | — | 0260-volume.js |
| clearVolume | 17434 | 8 | — | 0260-volume.js |
| setVolumeShade | 17444 | 15 | — | 0260-volume.js |
| solidNow | 17467 | 7 | — | 0260-volume.js |
| showSolidValues | 17474 | 17 | — | 0260-volume.js |
| solidRefresh | 17492 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17497 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17504 | 30 | — | 0260-volume.js |
| volumeSetup | 17535 | 10 | — | 0260-volume.js |
| realRegion | 17555 | 10 | — | 0260-volume.js |
| findRealRegion | 17565 | 58 | — | 0260-volume.js |
| signChanges | 17624 | 9 | — | 0260-volume.js |
| polar | 17633 | 1 | — | 0260-volume.js |
| regionExpr | 17636 | 6 | — | 0260-volume.js |
| regionNumeric | 17644 | 10 | — | 0260-volume.js |
| regionDigits | 17655 | 1 | — | 0260-volume.js |
| regionExact | 17661 | 1 | — | 0260-volume.js |
| regionIntegral | 17664 | 9 | — | 0260-volume.js |
| aboutValue | 17674 | 1 | — | 0260-volume.js |
| computeVolume | 17677 | 32 | — | 0260-volume.js |
| encOffer | 17712 | 9 | — | 0260-volume.js |
| computeSurface | 17723 | 64 | — | 0260-volume.js |
| encD | 17810 | 1 | — | 0260-volume.js |
| encGrid | 17812 | 5 | — | 0260-volume.js |
| encParts | 17818 | 22 | — | 0260-volume.js |
| encEdge | 17842 | 14 | — | 0260-volume.js |
| nearSimples | 17857 | 12 | — | 0260-volume.js |
| nearSimple | 17869 | 1 | — | 0260-volume.js |
| shiftSq | 17871 | 1 | — | 0260-volume.js |
| encValues | 17873 | 1 | — | 0260-volume.js |
| encRound | 17875 | 39 | — | 0260-volume.js |
| encRect | 17916 | 33 | — | 0260-volume.js |
| encSum | 17951 | 28 | — | 0260-volume.js |
| encNumeric | 17981 | 6 | — | 0260-volume.js |
| encText | 17988 | 12 | — | 0260-volume.js |
| encExpr | 18002 | 13 | — | 0260-volume.js |
| encIntegral | 18017 | 20 | — | 0260-volume.js |
| encRegion | 18040 | 34 | — | 0260-volume.js |
| computeEnclosed | 18075 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18165 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18166 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18179 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18191 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18212 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18214 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18313 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18385 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18402 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18402 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18404 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18411 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18426 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18434 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18440 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18474 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18484 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18496 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18580 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18586 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18595 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18668 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18670 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18679 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18704 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18735 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18801 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18821 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18834 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18845 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18846 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18852 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18902 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18903 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18909 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18933 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18942 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18973 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18980 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18983 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18990 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19008 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19012 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19036 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19043 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19048 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19049 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19233 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19246 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19296 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19304 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19320 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19354 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19372 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19373 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19380 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19386 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19398 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19403 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19418 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19437 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19458 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19508 | 10 | — | 0290-3d-plot-1.js |
| labText | 19519 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19522 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19523 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19534 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19549 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19554 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19573 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19588 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19617 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19619 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19621 | 1 | — | 0290-3d-plot-1.js |
| digits | 19623 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19633 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19637 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19644 | 29 | — | 0290-3d-plot-1.js |
| digText | 19674 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19683 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19685 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19687 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19691 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19703 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19783 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19792 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19808 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19815 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19988 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20015 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20044 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20065 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20077 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20090 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20103 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20163 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20166 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20195 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20273 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20304 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20346 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20392 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20399 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20405 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20414 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20419 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20425 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20426 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20427 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20431 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20432 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20433 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20441 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20493 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20517 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20574 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20604 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20635 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20659 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20666 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20721 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20728 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20939 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20958 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21001 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21004 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21005 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21007 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21011 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21017 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21132 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21181 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21201 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21336 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21349 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21406 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21527 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21692 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21735 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21935 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21956 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21958 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21969 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21988 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22019 | 1 | — | 0310-3d-plot-3.js |
| pp | 22021 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22024 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22031 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22041 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22048 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22086 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22126 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22134 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22141 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22171 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22173 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22180 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22197 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22211 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22286 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22401 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22471 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22500 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22553 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22578 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22637 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22649 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22901 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22905 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23688 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23701 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23722 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23753 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23973 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23974 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23976 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23985 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23986 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23988 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23991 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23992 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23998 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24009 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24010 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24023 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24056 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24070 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24090 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24113 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24137 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24158 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24173 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24193 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24219 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24229 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24252 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24265 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24291 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24821 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24827 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24829 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24848 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24906 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24910 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24916 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24924 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24936 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25139 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25142 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25145 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25146 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25147 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25173 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25180 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25192 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25201 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25221 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25244 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25250 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25254 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25273 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25311 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25355 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25389 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25391 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25392 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25398 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25400 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25412 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25425 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25437 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25448 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25467 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25480 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25502 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25509 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25521 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25526 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25571 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25599 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25614 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25651 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25719 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25932 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25957 | 14 | — | 0380-user-definitions.js |
| noteNames | 25972 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25988 | 26 | — | 0380-user-definitions.js |
| renameDef | 26018 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26027 | 1 | — | 0380-user-definitions.js |
| openDefs | 26028 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26175 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26183 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26202 | 9 | — | 0390-exchange-rates.js |
| openRates | 26211 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26245 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26255 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26256 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26265 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26276 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26286 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26330 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26351 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26363 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26376 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26389 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26390 | 28 | — | 0400-history-search-selection.js |
| selKey | 26423 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26424 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26448 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26473 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26481 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26509 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26517 | 12 | — | 0400-history-search-selection.js |
| selMore | 26529 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26602 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26607 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26619 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26620 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26636 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26645 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26670 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26695 | 12 | — | 0410-memory-keys.js |
| showMemory | 26707 | 6 | — | 0410-memory-keys.js |
| memOp | 26719 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26736 | 3 | — | 0410-memory-keys.js |
| memAdd | 26739 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26790 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26807 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26817 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26823 | 5 | — | 0420-what-is-new.js |
| closeNews | 26830 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26831 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26876 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26899 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26900 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26903 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26914 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26916 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26945 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26955 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26960 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26969 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27019 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27021 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27037 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27046 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27055 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27073 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27095 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27113 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27122 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27139 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27142 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27148 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27157 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27167 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27178 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27202 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27223 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27224 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27238 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27244 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27250 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27265 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27369 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27376 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27404 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27410 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27419 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27426 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27435 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27440 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27445 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27446 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27447 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27456 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27461 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27472 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27479 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27503 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27506 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27523 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27554 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27561 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27564 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27567 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27571 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27582 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27601 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27820 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27838 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27840 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27848 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27851 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27860 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27867 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27874 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27902 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27903 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27907 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27919 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27933 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27995 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28028 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28117 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28130 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28163 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28226 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28228 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28264 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28277 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28279 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28297 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28310 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28319 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28324 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28385 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28395 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28405 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28508 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28583 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28633 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28706 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28746 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28751 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28757 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28815 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28824 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28844 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28845 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28846 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28848 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28851 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28852 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28898 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28913 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28917 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28923 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28929 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28975 | 1 | — | 0450-conversion.js |
| fuelFrom | 28976 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28979 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28998 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29000 | 5 | — | 0460-statistics-1.js |
| statNum | 29006 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29021 | 5 | — | 0460-statistics-1.js |
| statVal | 29030 | 4 | — | 0460-statistics-1.js |
| statPlain | 29042 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29053 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29065 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29077 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29090 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29097 | 4 | — | 0460-statistics-1.js |
| statMedian | 29107 | 1 | — | 0460-statistics-1.js |
| statSum | 29111 | 5 | — | 0460-statistics-1.js |
| statOne | 29117 | 17 | — | 0460-statistics-1.js |
| allSame | 29137 | 1 | — | 0460-statistics-1.js |
| statLine | 29140 | 17 | — | 0460-statistics-1.js |
| statR2 | 29159 | 10 | — | 0460-statistics-1.js |
| statModels | 29170 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29289 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29299 | 14 | — | 0460-statistics-1.js |
| slipKey | 29341 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29343 | 155 | — | 0460-statistics-1.js |
| importDecode | 29513 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29530 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29551 | 7 | — | 0460-statistics-1.js |
| importParse | 29559 | 33 | — | 0460-statistics-1.js |
| importFailText | 29592 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29603 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29618 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29693 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29717 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29723 | 2 | — | 0460-statistics-1.js |
| noteWord | 29727 | 1 | — | 0460-statistics-1.js |
| noteUses | 29729 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29743 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30419 | 9 | — | 0460-statistics-1.js |
| DISTS | 30429 | 7 | — | 0460-statistics-1.js |
| distCheck | 30438 | 7 | — | 0460-statistics-1.js |
| distPdf | 30446 | 14 | — | 0460-statistics-1.js |
| distMoments | 30481 | 7 | — | 0470-statistics-2.js |
| distRange | 30488 | 8 | — | 0470-statistics-2.js |
| distExpr | 30502 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30519 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30562 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30590 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30606 | 8 | — | 0470-statistics-2.js |
| tickNum | 30614 | 1 | — | 0470-statistics-2.js |
| binStep | 30618 | 10 | — | 0470-statistics-2.js |
| statPoly | 30629 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30650 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30652 | 1 | — | 0470-statistics-2.js |
| statsNow | 30658 | 1 | — | 0470-statistics-2.js |
| statsWith | 30665 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30677 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30700 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30714 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31452 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31837 | 1 | — | 0480-tools-1.js |
| toolMatches | 31838 | 6 | — | 0480-tools-1.js |
| toolTexts | 31849 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31862 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31871 | 4 | — | 0480-tools-1.js |
| toolMoment | 31880 | 1 | — | 0480-tools-1.js |
| toolCopy | 31881 | 1 | — | 0480-tools-1.js |
| toolKeep | 31882 | 1 | — | 0480-tools-1.js |
| toolMemo | 31884 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31885 | 1 | — | 0480-tools-1.js |
| itApi | 31886 | 8 | — | 0480-tools-1.js |
| loadCAD | 31895 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31901 | 4 | — | 0480-tools-1.js |
| cadApi | 31905 | 12 | — | 0480-tools-1.js |
| openCAD | 31917 | 4 | — | 0480-tools-1.js |
| pickCad | 31923 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31948 | 8 | — | 0480-tools-1.js |
| cadArrived | 31956 | 26 | — | 0480-tools-1.js |
| loadAR | 31983 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31986 | 4 | — | 0480-tools-1.js |
| arApi | 31992 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31999 | 3 | — | 0480-tools-1.js |
| loadTech | 32005 | 4 | — | 0480-tools-1.js |
| jsonOf | 32009 | 1 | — | 0480-tools-1.js |
| techApi | 32010 | 23 | — | 0480-tools-1.js |
| openTech | 32033 | 3 | — | 0480-tools-1.js |
| addToolLine | 32038 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32052 | 1 | — | 0480-tools-1.js |
| itKindOf | 32057 | 15 | — | 0480-tools-1.js |
| itWork | 32072 | 4 | — | 0480-tools-1.js |
| itPreview | 32077 | 8 | — | 0480-tools-1.js |
| itCommit | 32086 | 8 | — | 0480-tools-1.js |
| updateItBand | 32097 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32113 | 3 | — | 0480-tools-1.js |
| useTool | 32116 | 11 | — | 0480-tools-1.js |
| toolRow | 32127 | 5 | — | 0480-tools-1.js |
| openTools | 32132 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32198 | 2 | — | 0480-tools-1.js |
| PV | 32201 | 23 | — | 0480-tools-1.js |
| PHYS | 32226 | 144 | — | 0480-tools-1.js |
| sigDigits | 32371 | 8 | — | 0480-tools-1.js |
| sigRound | 32381 | 13 | — | 0480-tools-1.js |
| unitShow | 32395 | 1 | — | 0480-tools-1.js |
| supNum | 32396 | 1 | — | 0480-tools-1.js |
| unitDim | 32399 | 8 | — | 0480-tools-1.js |
| physValue | 32409 | 14 | — | 0480-tools-1.js |
| physParse | 32424 | 6 | — | 0480-tools-1.js |
| physSolve | 32431 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32472 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32673 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32674 | 1 | — | 0480-tools-1.js |
| prRng | 32677 | 5 | — | 0480-tools-1.js |
| prGcd | 32682 | 1 | — | 0480-tools-1.js |
| prQ | 32683 | 1 | — | 0480-tools-1.js |
| prQtext | 32684 | 1 | — | 0480-tools-1.js |
| prPoly | 32687 | 9 | — | 0480-tools-1.js |
| prMake | 32697 | 75 | — | 0480-tools-1.js |
| prSteps | 32773 | 1 | — | 0480-tools-1.js |
| prAsk | 32774 | 6 | — | 0480-tools-1.js |
| prAnswer | 32781 | 8 | — | 0480-tools-1.js |
| prParts | 32790 | 7 | — | 0480-tools-1.js |
| prJudge | 32798 | 23 | — | 0480-tools-1.js |
| prHint | 32822 | 11 | — | 0480-tools-1.js |
| prRedo | 32833 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32834 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32835 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32839 | 2 | — | 0480-tools-1.js |
| prIsIT | 32841 | 1 | — | 0480-tools-1.js |
| prSub | 32842 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32843 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32844 | 76 | — | 0480-tools-1.js |
| prAskIT | 32920 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32946 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32958 | 18 | — | 0480-tools-1.js |
| prHintIT | 32977 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33005 | 32 | — | 0480-tools-1.js |
| itGoName | 33153 | 6 | — | 0490-tools-2.js |
| itGo | 33159 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33164 | 23 | — | 0490-tools-2.js |
| openITIndex | 33187 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33201 | 13 | — | 0490-tools-2.js |
| prPrint | 33214 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33224 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33334 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33418 | 1 | — | 0490-tools-2.js |
| cardOf | 33427 | 1 | — | 0490-tools-2.js |
| levelName | 33428 | 1 | — | 0490-tools-2.js |
| openLearn | 33429 | 30 | — | 0490-tools-2.js |
| cardGraph | 33460 | 34 | — | 0490-tools-2.js |
| cardExample | 33498 | 18 | — | 0490-tools-2.js |
| cardSection | 33516 | 1 | — | 0490-tools-2.js |
| symLearned | 33533 | 1 | — | 0490-tools-2.js |
| symDictInto | 33534 | 26 | — | 0490-tools-2.js |
| symExample | 33564 | 7 | — | 0490-tools-2.js |
| symSlider | 33572 | 25 | — | 0490-tools-2.js |
| openSymCard | 33598 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33625 | 33 | — | 0490-tools-2.js |
| openCard | 33659 | 34 | — | 0490-tools-2.js |
| autoArgs | 33694 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33704 | 27 | — | 0490-tools-2.js |
| keyWhere | 33735 | 8 | — | 0490-tools-2.js |
| howShown | 33743 | 1 | — | 0490-tools-2.js |
| howGo | 33744 | 1 | — | 0490-tools-2.js |
| howRow | 33745 | 9 | — | 0490-tools-2.js |
| cardForLine | 33755 | 24 | — | 0490-tools-2.js |
| cardKeys | 33780 | 1 | — | 0490-tools-2.js |
| cardHow | 33785 | 7 | — | 0490-tools-2.js |
| lsE | 33793 | 1 | — | 0490-tools-2.js |
| lsS | 33794 | 1 | — | 0490-tools-2.js |
| lessonFill | 33805 | 10 | — | 0490-tools-2.js |
| prHow | 33816 | 1 | — | 0490-tools-2.js |
| unitSheet | 33819 | 10 | — | 0490-tools-2.js |
| newestLine | 33832 | 1 | — | 0490-tools-2.js |
| openToolId | 33833 | 1 | — | 0490-tools-2.js |
| open3dTry | 33834 | 7 | — | 0490-tools-2.js |
| needLine | 33841 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33842 | 36 | — | 0490-tools-2.js |
| openAppCard | 33878 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33897 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33902 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33910 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33922 | 8 | — | 0500-lists.js |
| openLists | 33930 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33940 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34006 | 2 | — | 0510-result-actions.js |
| copyActs | 34008 | 1 | — | 0510-result-actions.js |
| valueSheet | 34009 | 6 | — | 0510-result-actions.js |
| resultSheet | 34023 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34036 | 7 | — | 0510-result-actions.js |
| keepResult | 34050 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34223 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34428 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34465 | 11 | — | 0520-settings.js |
| fitBar | 34482 | 8 | — | 0520-settings.js |
| fitEntry | 34500 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34516 | 10 | — | 0520-settings.js |
| precisionSheet | 34527 | 14 | — | 0520-settings.js |
| cycle | 34541 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34567 | 5 | — | 0530-about.js |
| shareApp | 34573 | 6 | — | 0530-about.js |
| sendFeedback | 34581 | 9 | — | 0530-about.js |
| openAbout | 34590 | 51 | — | 0530-about.js |
| loadLicenses | 34642 | 10 | — | 0530-about.js |
| openLicenses | 34652 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34682 | 1 | — | 0540-pro.js |
| proPrompt | 34688 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34725 | 5 | — | 0540-pro.js |
| openTerms | 34733 | 1 | — | 0540-pro.js |
| cautionLine | 34739 | 4 | — | 0540-pro.js |
| joinSentences | 34744 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34749 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34761 | 1 | — | 0540-pro.js |
| PRO_LINE | 34763 | 24 | — | 0540-pro.js |
| PRO_INFO | 34788 | 32 | — | 0540-pro.js |
| proFeatures | 34824 | 7 | — | 0540-pro.js |
| proIco | 34854 | 6 | — | 0540-pro.js |
| freeFeatures | 34861 | 6 | — | 0540-pro.js |
| openPro | 34867 | 7 | — | 0540-pro.js |
| proStrip | 34878 | 18 | — | 0540-pro.js |
| fillPro | 34896 | 78 | — | 0540-pro.js |
| buyPro | 34974 | 4 | — | 0540-pro.js |
| restorePro | 34978 | 5 | — | 0540-pro.js |
| proChanged | 34984 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35000 | 30 | — | 0550-export.js |
| plainNumber | 35035 | 4 | — | 0550-export.js |
| clearHistImport | 35047 | 4 | histImport | 0550-export.js |
| importHistory | 35051 | 6 | histImport | 0550-export.js |
| csvContext | 35072 | 6 | — | 0550-export.js |
| readContext | 35078 | 13 | — | 0550-export.js |
| mapSnapshot | 35091 | 1 | — | 0550-export.js |
| fitFormOk | 35096 | 1 | — | 0550-export.js |
| histArith | 35102 | 28 | — | 0550-export.js |
| histValueOk | 35130 | 1 | — | 0550-export.js |
| histDec | 35138 | 1 | — | 0550-export.js |
| histKindCell | 35146 | 1 | — | 0550-export.js |
| histValueCell | 35153 | 1 | — | 0550-export.js |
| histSolFits | 35156 | 9 | — | 0550-export.js |
| histValueFits | 35168 | 21 | — | 0550-export.js |
| histToolFromFile | 35193 | 15 | — | 0550-export.js |
| histKeyExpr | 35209 | 1 | — | 0550-export.js |
| histFromComma | 35211 | 7 | — | 0550-export.js |
| histFromFile | 35222 | 6 | — | 0550-export.js |
| histExprFromFile | 35231 | 4 | — | 0550-export.js |
| histMinute | 35237 | 1 | — | 0550-export.js |
| histFileSame | 35250 | 23 | — | 0550-export.js |
| histAnswerKey | 35276 | 6 | — | 0550-export.js |
| histSameLine | 35285 | 2 | — | 0550-export.js |
| renumberRead | 35291 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35306 | 6 | — | 0550-export.js |
| parseHistoryFile | 35313 | 91 | — | 0550-export.js |
| histCsvKey | 35429 | 1 | — | 0550-export.js |
| readHistoryFile | 35438 | 85 | histPinned | 0550-export.js |
| historyFileText | 35527 | 1 | — | 0550-export.js |
| exportHistory | 35530 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35561 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35566 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35574 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35584 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35590 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35599 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35617 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35647 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35670 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35677 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35712 | 7 | — | 0570-back-pause.js |
| resetKeys | 35723 | 5 | — | 0570-back-pause.js |
| resetSheet | 35728 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35753 | 12 | — | 0570-back-pause.js |
| undoReady | 35767 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35771 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35773 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35776 | 7 | — | 0570-back-pause.js |
| resetAll | 35783 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35813 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35822 | 23 | — | 0570-back-pause.js |
| defsOf | 35845 | 1 | — | 0570-back-pause.js |
| namesGone | 35847 | 10 | — | 0570-back-pause.js |
| putBackLater | 35860 | 7 | — | 0570-back-pause.js |
| lostSheet | 35869 | 10 | — | 0570-back-pause.js |
| resetUndo | 35879 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35940 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35949 | 4 | — | 0570-back-pause.js |
| plainObj | 35953 | 1 | — | 0570-back-pause.js |
| keptInner | 35955 | 1 | — | 0570-back-pause.js |
| nameOk | 35957 | 1 | — | 0570-back-pause.js |
| textOk | 35958 | 1 | — | 0570-back-pause.js |
| defVarOk | 35959 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35960 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35963 | 2 | — | 0570-back-pause.js |
| backupValue | 35966 | 57 | — | 0570-back-pause.js |
| backupCheck | 36026 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36075 | 4 | — | 0570-back-pause.js |
| utf8Size | 36100 | 10 | — | 0570-back-pause.js |
| megabytes | 36110 | 1 | — | 0570-back-pause.js |
| groupedInt | 36111 | 1 | — | 0570-back-pause.js |
| backupOver | 36113 | 35 | — | 0570-back-pause.js |
| backupData | 36149 | 24 | — | 0570-back-pause.js |
| backupExport | 36173 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36210 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36224 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36242 | 13 | — | 0570-back-pause.js |
| backupArrived | 36256 | 7 | — | 0570-back-pause.js |
| backupSheet | 36264 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36294 | 1 | — | 0570-back-pause.js |
| defineEach | 36296 | 12 | — | 0570-back-pause.js |
| backupApply | 36308 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36359 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36360 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36393 | 3 | — | 0580-boot.js |
| activeSkin | 36396 | 1 | — | 0580-boot.js |
| skinFace | 36398 | 6 | — | 0580-boot.js |
| openSettingAt | 36405 | 8 | — | 0580-boot.js |
| openThemes | 36414 | 5 | — | 0580-boot.js |
| closeSkinTip | 36424 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36425 | 21 | skinTip | 0580-boot.js |
| tellBars | 36449 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36459 | 7 | — | 0580-boot.js |
| addKeyHint | 36467 | 4 | — | 0580-boot.js |
| syncKeyHints | 36471 | 6 | — | 0580-boot.js |
| fitKeyHints | 36479 | 13 | — | 0580-boot.js |
| applyTheme | 36493 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36524 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36548 | 20 | — | 0580-boot.js |
| chooseLanguage | 36571 | 5 | — | 0580-boot.js |
| langAutoLabel | 36577 | 5 | — | 0580-boot.js |
| langAutoNote | 36582 | 1 | — | 0580-boot.js |
| setLanguage | 36583 | 25 | — | 0580-boot.js |
| boot | 36632 | 28 | — | 0580-boot.js |
| startupMark | 36665 | 8 | — | 0580-boot.js |
| startEngine | 36673 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
