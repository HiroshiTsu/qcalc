# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,732、ページの関数の一番上の関数 1,605、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22907 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30716 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29745 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24293 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5203 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22651 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27603 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25721 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34225 | 205 | settings | 0520-settings.js |
| openPlot | 13539 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16457 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24938 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21737 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32474 | 193 | tools | 0480-tools-1.js |
| openWhole | 8974 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19051 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31454 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20730 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19817 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16680 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21529 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29345 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11288 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26030 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32228 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17245 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16202 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15956 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14241 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21203 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11450 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1692 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2683 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27837 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1566 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10710 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1699 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2189 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2424 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26203 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8108 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2648 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26331 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29618 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1696 | 46 | 2 | keepLine, releaseKept |
| histSel | 1674 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1701 | 7 | 2 | liveCell, liveCellOff |
| page | 1983 | 7 | 2 | setPage, settingsChanged |
| sugData | 12364 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36360 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1674 | 4 | 2 | closeNews, showNews |
| memory | 1676 | 4 | 2 | memAdd, memOp |
| fromBand | 1702 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 543 | 3 | 2 | ansAgain, ansBack |
| committing | 5180 | 3 | 2 | commit, commitWork |
| stopping | 5180 | 3 | 2 | commit, commitWork |
| skinTip | 36425 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1674 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1701 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1772 | 2 | 2 | autoFold, foldKeys |
| refitT | 762 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 843 | 1 | 2 | openSettings, saveSettings |
| livePending | 1700 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5180 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11823 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12364 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35046 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27047 | 4 | 1 | digitsMark |
| histReveal | 1705 | 3 | 1 | revealHistLine |
| pinch | 1832 | 3 | 1 | bindPinch |
| engineName | 34559 | 3 | 1 | startEngine |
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
| sureZeros | 7590 | 11 | — | 0120-giac-3.js |
| halfUlp | 7602 | 6 | — | 0120-giac-3.js |
| keptValue | 7615 | 7 | — | 0120-giac-3.js |
| applyUnc | 7624 | 12 | — | 0120-giac-3.js |
| settlePM | 7640 | 1 | — | 0120-giac-3.js |
| settleUnc | 7645 | 22 | — | 0120-giac-3.js |
| pmRight | 7684 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7685 | 1 | — | 0120-giac-3.js |
| lossKind | 7686 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7701 | 1 | — | 0120-giac-3.js |
| lossFound | 7704 | 17 | — | 0120-giac-3.js |
| settleLoss | 7723 | 31 | — | 0120-giac-3.js |
| lossPreview | 7756 | 6 | — | 0120-giac-3.js |
| decParts | 7764 | 6 | — | 0120-giac-3.js |
| sigDigits | 7771 | 1 | — | 0120-giac-3.js |
| roundSig | 7773 | 12 | — | 0120-giac-3.js |
| decAgree | 7786 | 7 | — | 0120-giac-3.js |
| curPrecision | 7794 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7798 | 1 | — | 0120-giac-3.js |
| ansBack | 7814 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7832 | 1 | — | 0120-giac-3.js |
| bigGet | 7838 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7841 | 1 | — | 0120-giac-3.js |
| bigTried | 7842 | 1 | — | 0120-giac-3.js |
| hpGet | 7843 | 1 | — | 0120-giac-3.js |
| selUnc | 7847 | 5 | — | 0120-giac-3.js |
| lineUsable | 7853 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7855 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7859 | 5 | — | 0120-giac-3.js |
| refApprox | 7865 | 12 | — | 0120-giac-3.js |
| refineRefs | 7881 | 31 | — | 0120-giac-3.js |
| askExact | 7918 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7926 | 10 | — | 0120-giac-3.js |
| knowSure | 7938 | 26 | — | 0120-giac-3.js |
| sureRefs | 7965 | 1 | — | 0120-giac-3.js |
| lineAgain | 7971 | 1 | — | 0120-giac-3.js |
| bigExact | 7972 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8014 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8026 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8032 | 4 | — | 0120-giac-3.js |
| insertResult | 8037 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8075 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8084 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8086 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8092 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8093 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8101 | 1 | — | 0120-giac-3.js |
| renderHistory | 8109 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8148 | 4 | — | 0120-giac-3.js |
| drawOlder | 8152 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8167 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8171 | 12 | — | 0120-giac-3.js |
| historyItem | 8184 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8247 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8273 | 16 | — | 0120-giac-3.js |
| oneItems | 8295 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8296 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8297 | 11 | — | 0120-giac-3.js |
| oneLines | 8308 | 14 | — | 0120-giac-3.js |
| edgeFade | 8324 | 6 | — | 0120-giac-3.js |
| fadeSel | 8334 | 1 | — | 0120-giac-3.js |
| fadesIn | 8335 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8348 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8357 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8383 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8434 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8435 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8443 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8477 | 92 | — | 0120-giac-3.js |
| functionOfX | 8572 | 8 | — | 0120-giac-3.js |
| outerParens | 8581 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8600 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8659 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8669 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8679 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8692 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8696 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8708 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8721 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8724 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8744 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8750 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8751 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8758 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8787 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8788 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8792 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8812 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8927 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8974 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9163 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9228 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9260 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9281 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10395 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10409 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10412 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10419 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10436 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10440 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10441 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10453 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10464 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10526 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10565 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10694 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10736 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10743 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10744 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10756 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10757 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10758 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10759 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10765 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10791 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10799 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10865 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10907 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10916 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10925 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10934 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10944 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10958 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10974 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10979 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10991 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10992 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10994 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10997 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11004 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11016 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11017 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11019 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11028 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11043 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11054 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11055 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11072 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11088 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11103 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11117 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11118 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11120 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11168 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11186 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11194 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11215 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11216 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11227 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11240 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11274 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11288 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11442 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11451 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11469 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11478 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11499 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11505 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11526 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11532 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11542 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11557 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11589 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11594 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11633 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11662 | 17 | — | 0150-a-line-of-the.js |
| panel | 11681 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11726 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11795 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11803 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11824 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11829 | 14 | — | 0160-examples.js |
| runStarter | 11843 | 6 | nextOpts | 0160-examples.js |
| useExample | 11993 | 5 | — | 0160-examples.js |
| openExamples | 11998 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12032 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12067 | 7 | — | 0170-catalogs.js |
| catName | 12111 | 1 | — | 0170-catalogs.js |
| openCatalog | 12230 | 73 | — | 0170-catalogs.js |
| catalogRow | 12303 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12337 | 11 | — | 0170-catalogs.js |
| useItem | 12348 | 5 | — | 0170-catalogs.js |
| unitText | 12390 | 5 | — | 0170-catalogs.js |
| loadSugData | 12395 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12402 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12430 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12446 | 15 | — | 0170-catalogs.js |
| unitsIn | 12463 | 14 | — | 0170-catalogs.js |
| unitNote | 12477 | 1 | — | 0170-catalogs.js |
| conversionChips | 12512 | 13 | — | 0170-catalogs.js |
| nameChips | 12527 | 40 | — | 0170-catalogs.js |
| unitCategory | 12568 | 4 | — | 0170-catalogs.js |
| showSuggest | 12572 | 11 | — | 0170-catalogs.js |
| applySuggest | 12584 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12605 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12647 | 62 | — | 0170-catalogs.js |
| argContext | 12714 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12732 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12768 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12796 | 1 | — | 0180-plot.js |
| topParts | 12798 | 12 | — | 0180-plot.js |
| topEquals | 12811 | 9 | — | 0180-plot.js |
| lineItems | 12823 | 28 | — | 0180-plot.js |
| equal2dKey | 12855 | 1 | — | 0180-plot.js |
| equal2dFor | 12856 | 9 | — | 0180-plot.js |
| plotItems | 12865 | 7 | — | 0180-plot.js |
| itemDefines | 12875 | 1 | — | 0180-plot.js |
| boxKind | 12889 | 1 | — | 0180-plot.js |
| tRange | 12891 | 1 | — | 0180-plot.js |
| sampleCurve | 12893 | 27 | — | 0180-plot.js |
| marchCells | 12922 | 48 | — | 0180-plot.js |
| gridAxis | 12970 | 1 | — | 0180-plot.js |
| computeImplicit | 12972 | 50 | — | 0180-plot.js |
| implicitWindow | 13023 | 8 | — | 0180-plot.js |
| shownExpr | 13034 | 1 | — | 0180-plot.js |
| setItems | 13035 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13075 | 1 | — | 0190-sliders.js |
| sliderLetters | 13077 | 10 | — | 0190-sliders.js |
| withSliders | 13088 | 7 | — | 0190-sliders.js |
| sliderOf | 13098 | 9 | — | 0190-sliders.js |
| sliderSet | 13107 | 5 | — | 0190-sliders.js |
| sliderValues | 13112 | 5 | — | 0190-sliders.js |
| sliderShown | 13117 | 1 | — | 0190-sliders.js |
| sliderBox | 13120 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13246 | 22 | — | 0190-sliders.js |
| sliderGif | 13270 | 39 | — | 0190-sliders.js |
| frameWithBand | 13310 | 12 | — | 0190-sliders.js |
| closedCurve | 13324 | 6 | — | 0190-sliders.js |
| selfCrossings | 13336 | 35 | — | 0190-sliders.js |
| crossesItself | 13371 | 38 | — | 0190-sliders.js |
| overlapShare | 13412 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13448 | 1 | — | 0190-sliders.js |
| curveValue | 13449 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13465 | 23 | — | 0190-sliders.js |
| computeCurves | 13488 | 12 | — | 0190-sliders.js |
| curvesBox | 13501 | 8 | — | 0190-sliders.js |
| drawCurves | 13509 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13529 | 10 | — | 0190-sliders.js |
| openPlot | 13539 | 204 | — | 0190-sliders.js |
| openPlotWith | 13751 | 30 | — | 0190-sliders.js |
| askEngine | 13787 | 4 | — | 0190-sliders.js |
| numValue | 13795 | 5 | — | 0190-sliders.js |
| exactText | 13801 | 4 | — | 0190-sliders.js |
| withoutC | 13808 | 8 | — | 0190-sliders.js |
| applyPending | 13817 | 45 | — | 0190-sliders.js |
| compute | 13862 | 98 | — | 0190-sliders.js |
| autoView | 13960 | 50 | — | 0190-sliders.js |
| ctlRoom | 14011 | 4 | — | 0190-sliders.js |
| withoutRoom | 14016 | 5 | — | 0190-sliders.js |
| gifRoom | 14022 | 5 | — | 0190-sliders.js |
| niceStep | 14027 | 6 | — | 0190-sliders.js |
| engineNum | 14034 | 3 | — | 0190-sliders.js |
| fmt | 14038 | 7 | — | 0190-sliders.js |
| gridValues | 14047 | 8 | — | 0190-sliders.js |
| viewOk | 14056 | 4 | — | 0190-sliders.js |
| draw | 14060 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14171 | 27 | — | 0190-sliders.js |
| shortValue | 14200 | 10 | — | 0190-sliders.js |
| zoom | 14210 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14241 | 134 | — | 0190-sliders.js |
| showPoint | 14375 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14401 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14449 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14450 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14455 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14471 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14475 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14476 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14491 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14520 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14530 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14551 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14614 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14625 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14636 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14647 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14672 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14687 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14708 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14715 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14722 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14741 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14759 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14761 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14774 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14801 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14803 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14808 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14821 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14829 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14831 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14850 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14873 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14879 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14887 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14906 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14937 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14949 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14962 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14964 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14969 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14975 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14976 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14978 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14979 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14986 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 15004 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15031 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15099 | 62 | — | 0230-area.js |
| syncAreaBox | 15162 | 8 | — | 0230-area.js |
| setAreaOpen | 15172 | 11 | — | 0230-area.js |
| revToggled | 15185 | 11 | — | 0230-area.js |
| revFailed | 15204 | 6 | — | 0230-area.js |
| revLit | 15210 | 1 | — | 0230-area.js |
| revTo3d | 15211 | 25 | — | 0230-area.js |
| revHint | 15238 | 13 | — | 0230-area.js |
| revReady | 15253 | 7 | — | 0230-area.js |
| buildShapes | 15264 | 27 | — | 0230-area.js |
| buildShapes2d | 15291 | 1 | — | 0230-area.js |
| drawShape2d | 15294 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15305 | 23 | — | 0230-area.js |
| areaG | 15328 | 1 | — | 0230-area.js |
| areaTyped | 15332 | 1 | — | 0230-area.js |
| areaPairChanged | 15333 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15405 | 16 | — | 0230-area.js |
| findCrossings | 15425 | 34 | — | 0230-area.js |
| crossingsOver | 15462 | 12 | — | 0230-area.js |
| niceNumber | 15476 | 14 | — | 0230-area.js |
| short | 15490 | 1 | — | 0230-area.js |
| numberPart | 15492 | 4 | — | 0230-area.js |
| splitRoots | 15497 | 8 | — | 0230-area.js |
| computeArea | 15508 | 11 | — | 0230-area.js |
| areaKey | 15520 | 4 | — | 0230-area.js |
| showAreaMode | 15524 | 7 | — | 0230-area.js |
| setAreaMode | 15531 | 11 | — | 0230-area.js |
| revealArea | 15543 | 9 | — | 0230-area.js |
| computeAreaOnly | 15553 | 75 | — | 0230-area.js |
| seriesY | 15630 | 11 | — | 0230-area.js |
| drawArea | 15641 | 88 | — | 0230-area.js |
| fmtK | 15730 | 5 | — | 0230-area.js |
| revState | 15736 | 4 | — | 0230-area.js |
| revUndoable | 15740 | 12 | — | 0230-area.js |
| revRestore | 15752 | 7 | — | 0230-area.js |
| revOpen | 15760 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15779 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15780 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15782 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15787 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15799 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15802 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15816 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15850 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15857 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15865 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15885 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15895 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15899 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15954 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15956 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16094 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16121 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16202 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16346 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16378 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16391 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16407 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16408 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16410 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16422 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16435 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16442 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16446 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16457 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16663 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16680 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16846 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16864 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16867 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16891 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16911 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16918 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16943 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16956 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17022 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17136 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17171 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17184 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17214 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17236 | 1 | — | 0260-volume.js |
| shapeTo3d | 17238 | 7 | — | 0260-volume.js |
| buildVolume3d | 17245 | 143 | — | 0260-volume.js |
| volumeAuto | 17390 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17402 | 6 | — | 0260-volume.js |
| drawSphere | 17410 | 25 | — | 0260-volume.js |
| clearVolume | 17436 | 8 | — | 0260-volume.js |
| setVolumeShade | 17446 | 15 | — | 0260-volume.js |
| solidNow | 17469 | 7 | — | 0260-volume.js |
| showSolidValues | 17476 | 17 | — | 0260-volume.js |
| solidRefresh | 17494 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17499 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17506 | 30 | — | 0260-volume.js |
| volumeSetup | 17537 | 10 | — | 0260-volume.js |
| realRegion | 17557 | 10 | — | 0260-volume.js |
| findRealRegion | 17567 | 58 | — | 0260-volume.js |
| signChanges | 17626 | 9 | — | 0260-volume.js |
| polar | 17635 | 1 | — | 0260-volume.js |
| regionExpr | 17638 | 6 | — | 0260-volume.js |
| regionNumeric | 17646 | 10 | — | 0260-volume.js |
| regionDigits | 17657 | 1 | — | 0260-volume.js |
| regionExact | 17663 | 1 | — | 0260-volume.js |
| regionIntegral | 17666 | 9 | — | 0260-volume.js |
| aboutValue | 17676 | 1 | — | 0260-volume.js |
| computeVolume | 17679 | 32 | — | 0260-volume.js |
| encOffer | 17714 | 9 | — | 0260-volume.js |
| computeSurface | 17725 | 64 | — | 0260-volume.js |
| encD | 17812 | 1 | — | 0260-volume.js |
| encGrid | 17814 | 5 | — | 0260-volume.js |
| encParts | 17820 | 22 | — | 0260-volume.js |
| encEdge | 17844 | 14 | — | 0260-volume.js |
| nearSimples | 17859 | 12 | — | 0260-volume.js |
| nearSimple | 17871 | 1 | — | 0260-volume.js |
| shiftSq | 17873 | 1 | — | 0260-volume.js |
| encValues | 17875 | 1 | — | 0260-volume.js |
| encRound | 17877 | 39 | — | 0260-volume.js |
| encRect | 17918 | 33 | — | 0260-volume.js |
| encSum | 17953 | 28 | — | 0260-volume.js |
| encNumeric | 17983 | 6 | — | 0260-volume.js |
| encText | 17990 | 12 | — | 0260-volume.js |
| encExpr | 18004 | 13 | — | 0260-volume.js |
| encIntegral | 18019 | 20 | — | 0260-volume.js |
| encRegion | 18042 | 34 | — | 0260-volume.js |
| computeEnclosed | 18077 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18167 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18168 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18181 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18193 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18214 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18216 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18315 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18387 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18404 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18404 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18406 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18413 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18428 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18436 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18442 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18476 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18486 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18498 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18582 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18588 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18597 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18670 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18672 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18681 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18706 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18737 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18803 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18823 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18836 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18847 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18848 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18854 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18904 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18905 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18911 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18935 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18944 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18975 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18982 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18985 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18992 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19010 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19014 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19038 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19045 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19050 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19051 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19235 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19248 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19298 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19306 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19322 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19356 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19374 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19375 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19382 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19388 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19400 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19405 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19420 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19439 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19460 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19510 | 10 | — | 0290-3d-plot-1.js |
| labText | 19521 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19524 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19525 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19536 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19551 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19556 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19575 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19590 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19619 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19621 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19623 | 1 | — | 0290-3d-plot-1.js |
| digits | 19625 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19635 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19639 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19646 | 29 | — | 0290-3d-plot-1.js |
| digText | 19676 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19685 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19687 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19689 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19693 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19705 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19785 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19794 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19810 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19817 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19990 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20017 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20046 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20067 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20079 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20092 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20105 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20165 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20168 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20197 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20275 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20306 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20348 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20394 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20401 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20407 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20416 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20421 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20427 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20428 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20429 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20433 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20434 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20435 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20443 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20495 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20519 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20576 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20606 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20637 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20661 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20668 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20723 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20730 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20941 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20960 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21003 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21006 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21007 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21009 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21013 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21019 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21134 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21183 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21203 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21338 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21351 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21408 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21529 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21694 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21737 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21937 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21958 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21960 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21971 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21990 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22021 | 1 | — | 0310-3d-plot-3.js |
| pp | 22023 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22026 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22033 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22043 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22050 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22088 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22128 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22136 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22143 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22173 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22175 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22182 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22199 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22213 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22288 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22403 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22473 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22502 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22555 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22580 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22639 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22651 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22903 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22907 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23690 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23703 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23724 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23755 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23975 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23976 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23978 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23987 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23988 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23990 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23993 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23994 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24000 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24011 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24012 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24025 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24058 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24072 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24092 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24115 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24139 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24160 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24175 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24195 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24221 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24231 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24254 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24267 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24293 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24823 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24829 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24831 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24850 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24908 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24912 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24918 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24926 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24938 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25141 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25144 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25147 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25148 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25149 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25175 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25182 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25194 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25203 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25223 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25246 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25252 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25256 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25275 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25313 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25357 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25391 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25393 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25394 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25400 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25402 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25414 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25427 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25439 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25450 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25469 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25482 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25504 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25511 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25523 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25528 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25573 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25601 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25616 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25653 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25721 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25934 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25959 | 14 | — | 0380-user-definitions.js |
| noteNames | 25974 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25990 | 26 | — | 0380-user-definitions.js |
| renameDef | 26020 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26029 | 1 | — | 0380-user-definitions.js |
| openDefs | 26030 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26177 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26185 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26204 | 9 | — | 0390-exchange-rates.js |
| openRates | 26213 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26247 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26257 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26258 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26267 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26278 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26288 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26332 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26353 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26365 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26378 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26391 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26392 | 28 | — | 0400-history-search-selection.js |
| selKey | 26425 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26426 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26450 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26475 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26483 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26511 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26519 | 12 | — | 0400-history-search-selection.js |
| selMore | 26531 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26604 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26609 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26621 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26622 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26638 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26647 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26672 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26697 | 12 | — | 0410-memory-keys.js |
| showMemory | 26709 | 6 | — | 0410-memory-keys.js |
| memOp | 26721 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26738 | 3 | — | 0410-memory-keys.js |
| memAdd | 26741 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26792 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26809 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26819 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26825 | 5 | — | 0420-what-is-new.js |
| closeNews | 26832 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26833 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26878 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26901 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26902 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26905 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26916 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26918 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26947 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26957 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26962 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26971 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27021 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27023 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27039 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27048 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27057 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27075 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27097 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27115 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27124 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27141 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27144 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27150 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27159 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27169 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27180 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27204 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27225 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27226 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27240 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27246 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27252 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27267 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27371 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27378 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27406 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27412 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27421 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27428 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27437 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27442 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27447 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27448 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27449 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27458 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27463 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27474 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27481 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27505 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27508 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27525 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27556 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27563 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27566 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27569 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27573 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27584 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27603 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27822 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27840 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27842 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27850 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27853 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27862 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27869 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27876 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27904 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27905 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27909 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27921 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27935 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27997 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28030 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28119 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28132 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28165 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28228 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28230 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28266 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28279 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28299 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28312 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28321 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28322 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28326 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28387 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28397 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28407 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28510 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28585 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28635 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28708 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28748 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28753 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28759 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28817 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28826 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28846 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28847 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28848 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28850 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28853 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28854 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28900 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28915 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28919 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28925 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28931 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28977 | 1 | — | 0450-conversion.js |
| fuelFrom | 28978 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28981 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29000 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29002 | 5 | — | 0460-statistics-1.js |
| statNum | 29008 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29023 | 5 | — | 0460-statistics-1.js |
| statVal | 29032 | 4 | — | 0460-statistics-1.js |
| statPlain | 29044 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29055 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29067 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29079 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29092 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29099 | 4 | — | 0460-statistics-1.js |
| statMedian | 29109 | 1 | — | 0460-statistics-1.js |
| statSum | 29113 | 5 | — | 0460-statistics-1.js |
| statOne | 29119 | 17 | — | 0460-statistics-1.js |
| allSame | 29139 | 1 | — | 0460-statistics-1.js |
| statLine | 29142 | 17 | — | 0460-statistics-1.js |
| statR2 | 29161 | 10 | — | 0460-statistics-1.js |
| statModels | 29172 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29291 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29301 | 14 | — | 0460-statistics-1.js |
| slipKey | 29343 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29345 | 155 | — | 0460-statistics-1.js |
| importDecode | 29515 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29532 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29553 | 7 | — | 0460-statistics-1.js |
| importParse | 29561 | 33 | — | 0460-statistics-1.js |
| importFailText | 29594 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29605 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29620 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29695 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29719 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29725 | 2 | — | 0460-statistics-1.js |
| noteWord | 29729 | 1 | — | 0460-statistics-1.js |
| noteUses | 29731 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29745 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30421 | 9 | — | 0460-statistics-1.js |
| DISTS | 30431 | 7 | — | 0460-statistics-1.js |
| distCheck | 30440 | 7 | — | 0460-statistics-1.js |
| distPdf | 30448 | 14 | — | 0460-statistics-1.js |
| distMoments | 30483 | 7 | — | 0470-statistics-2.js |
| distRange | 30490 | 8 | — | 0470-statistics-2.js |
| distExpr | 30504 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30521 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30564 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30592 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30608 | 8 | — | 0470-statistics-2.js |
| tickNum | 30616 | 1 | — | 0470-statistics-2.js |
| binStep | 30620 | 10 | — | 0470-statistics-2.js |
| statPoly | 30631 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30652 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30654 | 1 | — | 0470-statistics-2.js |
| statsNow | 30660 | 1 | — | 0470-statistics-2.js |
| statsWith | 30667 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30679 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30702 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30716 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31454 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31839 | 1 | — | 0480-tools-1.js |
| toolMatches | 31840 | 6 | — | 0480-tools-1.js |
| toolTexts | 31851 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31864 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31873 | 4 | — | 0480-tools-1.js |
| toolMoment | 31882 | 1 | — | 0480-tools-1.js |
| toolCopy | 31883 | 1 | — | 0480-tools-1.js |
| toolKeep | 31884 | 1 | — | 0480-tools-1.js |
| toolMemo | 31886 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31887 | 1 | — | 0480-tools-1.js |
| itApi | 31888 | 8 | — | 0480-tools-1.js |
| loadCAD | 31897 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31903 | 4 | — | 0480-tools-1.js |
| cadApi | 31907 | 12 | — | 0480-tools-1.js |
| openCAD | 31919 | 4 | — | 0480-tools-1.js |
| pickCad | 31925 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31950 | 8 | — | 0480-tools-1.js |
| cadArrived | 31958 | 26 | — | 0480-tools-1.js |
| loadAR | 31985 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31988 | 4 | — | 0480-tools-1.js |
| arApi | 31994 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32001 | 3 | — | 0480-tools-1.js |
| loadTech | 32007 | 4 | — | 0480-tools-1.js |
| jsonOf | 32011 | 1 | — | 0480-tools-1.js |
| techApi | 32012 | 23 | — | 0480-tools-1.js |
| openTech | 32035 | 3 | — | 0480-tools-1.js |
| addToolLine | 32040 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32054 | 1 | — | 0480-tools-1.js |
| itKindOf | 32059 | 15 | — | 0480-tools-1.js |
| itWork | 32074 | 4 | — | 0480-tools-1.js |
| itPreview | 32079 | 8 | — | 0480-tools-1.js |
| itCommit | 32088 | 8 | — | 0480-tools-1.js |
| updateItBand | 32099 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32115 | 3 | — | 0480-tools-1.js |
| useTool | 32118 | 11 | — | 0480-tools-1.js |
| toolRow | 32129 | 5 | — | 0480-tools-1.js |
| openTools | 32134 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32200 | 2 | — | 0480-tools-1.js |
| PV | 32203 | 23 | — | 0480-tools-1.js |
| PHYS | 32228 | 144 | — | 0480-tools-1.js |
| sigDigits | 32373 | 8 | — | 0480-tools-1.js |
| sigRound | 32383 | 13 | — | 0480-tools-1.js |
| unitShow | 32397 | 1 | — | 0480-tools-1.js |
| supNum | 32398 | 1 | — | 0480-tools-1.js |
| unitDim | 32401 | 8 | — | 0480-tools-1.js |
| physValue | 32411 | 14 | — | 0480-tools-1.js |
| physParse | 32426 | 6 | — | 0480-tools-1.js |
| physSolve | 32433 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32474 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32675 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32676 | 1 | — | 0480-tools-1.js |
| prRng | 32679 | 5 | — | 0480-tools-1.js |
| prGcd | 32684 | 1 | — | 0480-tools-1.js |
| prQ | 32685 | 1 | — | 0480-tools-1.js |
| prQtext | 32686 | 1 | — | 0480-tools-1.js |
| prPoly | 32689 | 9 | — | 0480-tools-1.js |
| prMake | 32699 | 75 | — | 0480-tools-1.js |
| prSteps | 32775 | 1 | — | 0480-tools-1.js |
| prAsk | 32776 | 6 | — | 0480-tools-1.js |
| prAnswer | 32783 | 8 | — | 0480-tools-1.js |
| prParts | 32792 | 7 | — | 0480-tools-1.js |
| prJudge | 32800 | 23 | — | 0480-tools-1.js |
| prHint | 32824 | 11 | — | 0480-tools-1.js |
| prRedo | 32835 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32836 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32837 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32841 | 2 | — | 0480-tools-1.js |
| prIsIT | 32843 | 1 | — | 0480-tools-1.js |
| prSub | 32844 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32845 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32846 | 76 | — | 0480-tools-1.js |
| prAskIT | 32922 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32948 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32960 | 18 | — | 0480-tools-1.js |
| prHintIT | 32979 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33007 | 32 | — | 0480-tools-1.js |
| itGoName | 33155 | 6 | — | 0490-tools-2.js |
| itGo | 33161 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33166 | 23 | — | 0490-tools-2.js |
| openITIndex | 33189 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33203 | 13 | — | 0490-tools-2.js |
| prPrint | 33216 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33226 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33336 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33420 | 1 | — | 0490-tools-2.js |
| cardOf | 33429 | 1 | — | 0490-tools-2.js |
| levelName | 33430 | 1 | — | 0490-tools-2.js |
| openLearn | 33431 | 30 | — | 0490-tools-2.js |
| cardGraph | 33462 | 34 | — | 0490-tools-2.js |
| cardExample | 33500 | 18 | — | 0490-tools-2.js |
| cardSection | 33518 | 1 | — | 0490-tools-2.js |
| symLearned | 33535 | 1 | — | 0490-tools-2.js |
| symDictInto | 33536 | 26 | — | 0490-tools-2.js |
| symExample | 33566 | 7 | — | 0490-tools-2.js |
| symSlider | 33574 | 25 | — | 0490-tools-2.js |
| openSymCard | 33600 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33627 | 33 | — | 0490-tools-2.js |
| openCard | 33661 | 34 | — | 0490-tools-2.js |
| autoArgs | 33696 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33706 | 27 | — | 0490-tools-2.js |
| keyWhere | 33737 | 8 | — | 0490-tools-2.js |
| howShown | 33745 | 1 | — | 0490-tools-2.js |
| howGo | 33746 | 1 | — | 0490-tools-2.js |
| howRow | 33747 | 9 | — | 0490-tools-2.js |
| cardForLine | 33757 | 24 | — | 0490-tools-2.js |
| cardKeys | 33782 | 1 | — | 0490-tools-2.js |
| cardHow | 33787 | 7 | — | 0490-tools-2.js |
| lsE | 33795 | 1 | — | 0490-tools-2.js |
| lsS | 33796 | 1 | — | 0490-tools-2.js |
| lessonFill | 33807 | 10 | — | 0490-tools-2.js |
| prHow | 33818 | 1 | — | 0490-tools-2.js |
| unitSheet | 33821 | 10 | — | 0490-tools-2.js |
| newestLine | 33834 | 1 | — | 0490-tools-2.js |
| openToolId | 33835 | 1 | — | 0490-tools-2.js |
| open3dTry | 33836 | 7 | — | 0490-tools-2.js |
| needLine | 33843 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33844 | 36 | — | 0490-tools-2.js |
| openAppCard | 33880 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33899 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33904 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33912 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33924 | 8 | — | 0500-lists.js |
| openLists | 33932 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33942 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34008 | 2 | — | 0510-result-actions.js |
| copyActs | 34010 | 1 | — | 0510-result-actions.js |
| valueSheet | 34011 | 6 | — | 0510-result-actions.js |
| resultSheet | 34025 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34038 | 7 | — | 0510-result-actions.js |
| keepResult | 34052 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34225 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34430 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34467 | 11 | — | 0520-settings.js |
| fitBar | 34484 | 8 | — | 0520-settings.js |
| fitEntry | 34502 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34518 | 10 | — | 0520-settings.js |
| precisionSheet | 34529 | 14 | — | 0520-settings.js |
| cycle | 34543 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34569 | 5 | — | 0530-about.js |
| shareApp | 34575 | 6 | — | 0530-about.js |
| sendFeedback | 34583 | 9 | — | 0530-about.js |
| openAbout | 34592 | 51 | — | 0530-about.js |
| loadLicenses | 34644 | 10 | — | 0530-about.js |
| openLicenses | 34654 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34684 | 1 | — | 0540-pro.js |
| proPrompt | 34690 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34727 | 5 | — | 0540-pro.js |
| openTerms | 34735 | 1 | — | 0540-pro.js |
| cautionLine | 34741 | 4 | — | 0540-pro.js |
| joinSentences | 34746 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34751 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34763 | 1 | — | 0540-pro.js |
| PRO_LINE | 34765 | 24 | — | 0540-pro.js |
| PRO_INFO | 34790 | 32 | — | 0540-pro.js |
| proFeatures | 34826 | 7 | — | 0540-pro.js |
| proIco | 34856 | 6 | — | 0540-pro.js |
| freeFeatures | 34863 | 6 | — | 0540-pro.js |
| openPro | 34869 | 7 | — | 0540-pro.js |
| proStrip | 34880 | 18 | — | 0540-pro.js |
| fillPro | 34898 | 78 | — | 0540-pro.js |
| buyPro | 34976 | 4 | — | 0540-pro.js |
| restorePro | 34980 | 5 | — | 0540-pro.js |
| proChanged | 34986 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35002 | 30 | — | 0550-export.js |
| plainNumber | 35037 | 4 | — | 0550-export.js |
| clearHistImport | 35049 | 4 | histImport | 0550-export.js |
| importHistory | 35053 | 6 | histImport | 0550-export.js |
| csvContext | 35074 | 6 | — | 0550-export.js |
| readContext | 35080 | 13 | — | 0550-export.js |
| mapSnapshot | 35093 | 1 | — | 0550-export.js |
| fitFormOk | 35098 | 1 | — | 0550-export.js |
| histArith | 35104 | 28 | — | 0550-export.js |
| histValueOk | 35132 | 1 | — | 0550-export.js |
| histDec | 35140 | 1 | — | 0550-export.js |
| histKindCell | 35148 | 1 | — | 0550-export.js |
| histValueCell | 35155 | 1 | — | 0550-export.js |
| histSolFits | 35158 | 9 | — | 0550-export.js |
| histValueFits | 35170 | 21 | — | 0550-export.js |
| histToolFromFile | 35195 | 15 | — | 0550-export.js |
| histKeyExpr | 35211 | 1 | — | 0550-export.js |
| histFromComma | 35213 | 7 | — | 0550-export.js |
| histFromFile | 35224 | 6 | — | 0550-export.js |
| histExprFromFile | 35233 | 4 | — | 0550-export.js |
| histMinute | 35239 | 1 | — | 0550-export.js |
| histFileSame | 35252 | 23 | — | 0550-export.js |
| histAnswerKey | 35278 | 6 | — | 0550-export.js |
| histSameLine | 35287 | 2 | — | 0550-export.js |
| renumberRead | 35293 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35308 | 6 | — | 0550-export.js |
| parseHistoryFile | 35315 | 91 | — | 0550-export.js |
| histCsvKey | 35431 | 1 | — | 0550-export.js |
| readHistoryFile | 35440 | 85 | histPinned | 0550-export.js |
| historyFileText | 35529 | 1 | — | 0550-export.js |
| exportHistory | 35532 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35563 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35568 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35576 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35586 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35592 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35601 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35619 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35649 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35672 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35679 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35714 | 7 | — | 0570-back-pause.js |
| resetKeys | 35725 | 5 | — | 0570-back-pause.js |
| resetSheet | 35730 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35755 | 12 | — | 0570-back-pause.js |
| undoReady | 35769 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35773 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35775 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35778 | 7 | — | 0570-back-pause.js |
| resetAll | 35785 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35815 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35824 | 23 | — | 0570-back-pause.js |
| defsOf | 35847 | 1 | — | 0570-back-pause.js |
| namesGone | 35849 | 10 | — | 0570-back-pause.js |
| putBackLater | 35862 | 7 | — | 0570-back-pause.js |
| lostSheet | 35871 | 10 | — | 0570-back-pause.js |
| resetUndo | 35881 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35942 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35951 | 4 | — | 0570-back-pause.js |
| plainObj | 35955 | 1 | — | 0570-back-pause.js |
| keptInner | 35957 | 1 | — | 0570-back-pause.js |
| nameOk | 35959 | 1 | — | 0570-back-pause.js |
| textOk | 35960 | 1 | — | 0570-back-pause.js |
| defVarOk | 35961 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35962 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35965 | 2 | — | 0570-back-pause.js |
| backupValue | 35968 | 57 | — | 0570-back-pause.js |
| backupCheck | 36028 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36077 | 4 | — | 0570-back-pause.js |
| utf8Size | 36102 | 10 | — | 0570-back-pause.js |
| megabytes | 36112 | 1 | — | 0570-back-pause.js |
| groupedInt | 36113 | 1 | — | 0570-back-pause.js |
| backupOver | 36115 | 35 | — | 0570-back-pause.js |
| backupData | 36151 | 24 | — | 0570-back-pause.js |
| backupExport | 36175 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36212 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36226 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36244 | 13 | — | 0570-back-pause.js |
| backupArrived | 36258 | 7 | — | 0570-back-pause.js |
| backupSheet | 36266 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36296 | 1 | — | 0570-back-pause.js |
| defineEach | 36298 | 12 | — | 0570-back-pause.js |
| backupApply | 36310 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36361 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36362 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36395 | 3 | — | 0580-boot.js |
| activeSkin | 36398 | 1 | — | 0580-boot.js |
| skinFace | 36400 | 6 | — | 0580-boot.js |
| openSettingAt | 36407 | 8 | — | 0580-boot.js |
| openThemes | 36416 | 5 | — | 0580-boot.js |
| closeSkinTip | 36426 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36427 | 21 | skinTip | 0580-boot.js |
| tellBars | 36451 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36461 | 7 | — | 0580-boot.js |
| addKeyHint | 36469 | 4 | — | 0580-boot.js |
| syncKeyHints | 36473 | 6 | — | 0580-boot.js |
| fitKeyHints | 36481 | 13 | — | 0580-boot.js |
| applyTheme | 36495 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36526 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36550 | 20 | — | 0580-boot.js |
| chooseLanguage | 36573 | 5 | — | 0580-boot.js |
| langAutoLabel | 36579 | 5 | — | 0580-boot.js |
| langAutoNote | 36584 | 1 | — | 0580-boot.js |
| setLanguage | 36585 | 25 | — | 0580-boot.js |
| boot | 36634 | 28 | — | 0580-boot.js |
| startupMark | 36667 | 8 | — | 0580-boot.js |
| startEngine | 36675 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
