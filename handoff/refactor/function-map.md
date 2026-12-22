# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,628、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22805 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30613 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29642 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24191 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22549 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5145 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27500 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25619 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34122 | 205 | settings | 0520-settings.js |
| openPlot | 13437 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16355 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24836 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21635 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32371 | 193 | tools | 0480-tools-1.js |
| openWhole | 8875 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18949 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31351 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20628 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19715 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16578 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21427 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29242 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11204 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25928 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32125 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17143 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16100 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15854 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14139 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21101 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11366 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1623 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2614 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27734 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1497 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10627 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1630 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2120 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2355 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26101 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8009 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2579 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26229 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29515 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1627 | 46 | 2 | keepLine, releaseKept |
| histSel | 1605 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1632 | 7 | 2 | liveCell, liveCellOff |
| page | 1914 | 7 | 2 | setPage, settingsChanged |
| sugData | 12280 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36256 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1605 | 4 | 2 | closeNews, showNews |
| memory | 1607 | 4 | 2 | memAdd, memOp |
| fromBand | 1633 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5122 | 3 | 2 | commit, commitWork |
| stopping | 5122 | 3 | 2 | commit, commitWork |
| skinTip | 36321 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1605 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1632 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1703 | 2 | 2 | autoFold, foldKeys |
| refitT | 697 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 778 | 1 | 2 | openSettings, saveSettings |
| livePending | 1631 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5122 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11739 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12280 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34943 | 1 | 2 | clearHistImport, importHistory |
| S | 746 | 80 | 1 | openSettings |
| NF | 817 | 45 | 1 | applyNumFmt |
| commaMode | 817 | 35 | 1 | applyNumFmt |
| engineReady | 3174 | 11 | 1 | startEngine |
| ansNos | 1514 | 8 | 1 | setAnsNos |
| PRO | 1064 | 6 | 1 | proChanged |
| keysFolded | 2164 | 6 | 1 | foldKeys |
| dualKeys | 2120 | 5 | 1 | applyDualKeys |
| histTouching | 1646 | 4 | 1 | histTouchEnd |
| rpnKeys | 2073 | 4 | 1 | buildKeypad |
| digitsSeen | 26944 | 4 | 1 | digitsMark |
| histReveal | 1636 | 3 | 1 | revealHistLine |
| pinch | 1763 | 3 | 1 | bindPinch |
| engineName | 34456 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1631 | 2 | 1 | showPreview |
| progEl | 2292 | 2 | 1 | progBand |
| previewTimer | 3174 | 2 | 1 | exprChanged |
| busyTimer | 5122 | 2 | 1 | commitWork |
| flashTimer | 5416 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 697 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 524 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 675 | 1 | — | 0040-settings.js |
| clampText | 676 | 1 | — | 0040-settings.js |
| textFactor | 677 | 1 | — | 0040-settings.js |
| textScale | 678 | 1 | — | 0040-settings.js |
| histScale | 679 | 1 | — | 0040-settings.js |
| wrapMode | 687 | 1 | — | 0040-settings.js |
| wrapChars | 688 | 1 | — | 0040-settings.js |
| applyWrap | 689 | 5 | — | 0040-settings.js |
| applyTextSize | 698 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 714 | 5 | refitT | 0040-settings.js |
| setTextFactor | 721 | 8 | — | 0040-settings.js |
| saveSettings | 779 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 799 | 4 | — | 0050-number-format.js |
| localeFormat | 806 | 11 | — | 0050-number-format.js |
| groupLike | 824 | 14 | — | 0050-number-format.js |
| applyNumFmt | 839 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 869 | 13 | — | 0050-number-format.js |
| isDigit | 882 | 1 | — | 0050-number-format.js |
| ungroupDots | 888 | 4 | — | 0050-number-format.js |
| toInternal | 892 | 10 | — | 0050-number-format.js |
| basedPoint | 903 | 1 | — | 0050-number-format.js |
| toDisplay | 905 | 8 | — | 0050-number-format.js |
| mathSource | 929 | 13 | — | 0050-number-format.js |
| commaMath | 943 | 17 | — | 0050-number-format.js |
| decSign | 961 | 1 | — | 0050-number-format.js |
| digitSpaces | 973 | 22 | — | 0050-number-format.js |
| groupedRun | 998 | 11 | — | 0050-number-format.js |
| inverseProblem | 1012 | 7 | — | 0050-number-format.js |
| formatProblem | 1020 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1065 | 8 | — | 0060-pro.js |
| proOffered | 1073 | 1 | — | 0060-pro.js |
| hasPro | 1074 | 1 | — | 0060-pro.js |
| proGate | 1145 | 6 | — | 0060-pro.js |
| maxPrecision | 1151 | 1 | — | 0060-pro.js |
| try3dLeft | 1161 | 4 | — | 0060-pro.js |
| can3d | 1165 | 1 | — | 0060-pro.js |
| may3d | 1167 | 1 | — | 0060-pro.js |
| open3dOk | 1169 | 6 | — | 0060-pro.js |
| startTry3d | 1175 | 6 | — | 0060-pro.js |
| endTry3d | 1182 | 7 | — | 0060-pro.js |
| showTry3d | 1189 | 1 | — | 0060-pro.js |
| trycadLeft | 1194 | 1 | — | 0060-pro.js |
| trycadMark | 1198 | 1 | — | 0060-pro.js |
| trycadWasOn | 1199 | 1 | — | 0060-pro.js |
| cadOk | 1200 | 12 | — | 0060-pro.js |
| endTrycad | 1212 | 6 | — | 0060-pro.js |
| left3d | 1220 | 6 | — | 0060-pro.js |
| reviewApi | 1250 | 4 | — | 0060-pro.js |
| reviewRec | 1254 | 1 | — | 0060-pro.js |
| installTime | 1262 | 6 | — | 0060-pro.js |
| reviewWhy | 1269 | 22 | — | 0060-pro.js |
| reviewMoment | 1292 | 6 | — | 0060-pro.js |
| askReview | 1298 | 6 | — | 0060-pro.js |
| reviewNote | 1304 | 1 | — | 0060-pro.js |
| noteUse | 1310 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1315 | 9 | — | 0060-pro.js |
| reviewDone | 1325 | 7 | — | 0060-pro.js |
| decimalsOnly | 1339 | 1 | — | 0060-pro.js |
| optsFor | 1340 | 4 | — | 0060-pro.js |
| addNotes | 1347 | 4 | — | 0060-pro.js |
| exactBeside | 1354 | 4 | — | 0060-pro.js |
| plainerForms | 1358 | 16 | — | 0060-pro.js |
| engineOpts | 1374 | 7 | — | 0060-pro.js |
| timeLimit | 1404 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1422 | 14 | — | 0070-history.js |
| histLineCheck | 1462 | 16 | — | 0070-history.js |
| validAnsNo | 1478 | 1 | — | 0070-history.js |
| histNoOf | 1496 | 1 | — | 0070-history.js |
| numberLines | 1499 | 6 | histNo | 0070-history.js |
| ansSkip | 1513 | 1 | — | 0070-history.js |
| setAnsNos | 1522 | 4 | ansNos | 0070-history.js |
| ansOf | 1528 | 13 | — | 0070-history.js |
| ansFollowHistory | 1543 | 12 | — | 0070-history.js |
| ansNowIndex | 1556 | 6 | — | 0070-history.js |
| toAsk | 1577 | 1 | — | 0070-history.js |
| askUses | 1578 | 16 | — | 0070-history.js |
| saveHistoryNow | 1595 | 1 | — | 0070-history.js |
| trimHistory | 1598 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1657 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1663 | 1 | — | 0080-elements-1.js |
| histUser | 1664 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1665 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1691 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1706 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1717 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1739 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1745 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1764 | 1 | — | 0080-elements-1.js |
| pinchApply | 1767 | 9 | — | 0080-elements-1.js |
| freezeLong | 1780 | 9 | — | 0080-elements-1.js |
| thawLong | 1789 | 1 | — | 0080-elements-1.js |
| bindPinch | 1790 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1900 | 1 | — | 0080-elements-1.js |
| makeKey | 1939 | 44 | — | 0080-elements-1.js |
| bindPress | 1986 | 26 | — | 0080-elements-1.js |
| openVarPop | 2015 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2029 | 1 | — | 0080-elements-1.js |
| symPage | 2033 | 23 | — | 0080-elements-1.js |
| symFields | 2057 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2074 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2122 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2145 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2146 | 12 | — | 0080-elements-1.js |
| foldKeys | 2165 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2181 | 35 | — | 0080-elements-1.js |
| setPage | 2216 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2229 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2242 | 9 | — | 0080-elements-1.js |
| progOn | 2262 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2263 | 4 | — | 0080-elements-1.js |
| progType | 2268 | 7 | — | 0080-elements-1.js |
| progInt | 2276 | 5 | — | 0080-elements-1.js |
| progParts | 2281 | 11 | — | 0080-elements-1.js |
| progBand | 2293 | 10 | progEl | 0080-elements-1.js |
| progSave | 2303 | 1 | — | 0080-elements-1.js |
| rpnClean | 2319 | 9 | — | 0080-elements-1.js |
| rpnItem | 2329 | 8 | — | 0080-elements-1.js |
| rpnLine | 2338 | 1 | — | 0080-elements-1.js |
| rpnFill | 2340 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2347 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2354 | 1 | — | 0080-elements-1.js |
| rpnSave | 2356 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2357 | 1 | — | 0080-elements-1.js |
| rpnKey | 2361 | 7 | — | 0080-elements-1.js |
| rpnArg | 2371 | 14 | — | 0080-elements-1.js |
| rpnWork | 2388 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2398 | 1 | — | 0080-elements-1.js |
| rpnTake | 2399 | 15 | — | 0080-elements-1.js |
| rpnOp | 2414 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2439 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2450 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2461 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2467 | 7 | — | 0080-elements-1.js |
| rpnShown | 2478 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2491 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2522 | 6 | — | 0080-elements-1.js |
| progRefresh | 2529 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2534 | 37 | — | 0080-elements-1.js |
| offerUndo | 2580 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2585 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2603 | 8 | — | 0080-elements-1.js |
| tgt | 2615 | 1 | — | 0080-elements-1.js |
| targetChanged | 2616 | 1 | — | 0080-elements-1.js |
| boxSelected | 2618 | 1 | — | 0080-elements-1.js |
| insert | 2619 | 32 | — | 0080-elements-1.js |
| naturalKey | 2656 | 17 | — | 0080-elements-1.js |
| naturalMove | 2675 | 11 | — | 0080-elements-1.js |
| mlOn | 2693 | 1 | — | 0080-elements-1.js |
| mlSetup | 2704 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2733 | 1 | — | 0080-elements-1.js |
| mlFromField | 2736 | 12 | — | 0080-elements-1.js |
| mlChanged | 2749 | 12 | — | 0080-elements-1.js |
| mlWords | 2762 | 5 | — | 0080-elements-1.js |
| mlTeX | 2772 | 15 | — | 0080-elements-1.js |
| mlInsert | 2788 | 11 | — | 0080-elements-1.js |
| mlAction | 2800 | 9 | — | 0080-elements-1.js |
| action | 2809 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2899 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3017 | 14 | — | 0080-elements-1.js |
| autosize | 3031 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3053 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3060 | 15 | — | 0080-elements-1.js |
| revealX | 3075 | 15 | — | 0080-elements-1.js |
| focusExpr | 3090 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3108 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3141 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3157 | 7 | — | 0090-elements-2.js |
| normalizeField | 3164 | 7 | — | 0090-elements-2.js |
| noteField | 3181 | 9 | — | 0090-elements-2.js |
| stepField | 3190 | 13 | — | 0090-elements-2.js |
| syncTyping | 3205 | 1 | — | 0090-elements-2.js |
| exprChanged | 3206 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3227 | 1 | — | 0090-elements-2.js |
| updateMathView | 3231 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3261 | 8 | — | 0090-elements-2.js |
| mathMarks | 3272 | 9 | — | 0090-elements-2.js |
| naturalSource | 3284 | 8 | — | 0090-elements-2.js |
| revealAt | 3292 | 10 | — | 0090-elements-2.js |
| revealIn | 3303 | 5 | — | 0090-elements-2.js |
| inputNotes | 3343 | 82 | — | 0090-elements-2.js |
| withNotes | 3426 | 10 | — | 0090-elements-2.js |
| previewFor | 3438 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3465 | 9 | — | 0090-elements-2.js |
| previewRefs | 3477 | 9 | — | 0090-elements-2.js |
| runPreview | 3486 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3522 | 16 | — | 0090-elements-2.js |
| shownText | 3539 | 6 | — | 0090-elements-2.js |
| displayResult | 3545 | 6 | — | 0090-elements-2.js |
| copyResultText | 3553 | 5 | — | 0090-elements-2.js |
| latexOf | 3561 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3595 | 20 | — | 0090-elements-2.js |
| ungroupText | 3617 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3623 | 4 | — | 0090-elements-2.js |
| resultText | 3627 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3638 | 40 | — | 0090-elements-2.js |
| supText | 3691 | 1 | — | 0090-elements-2.js |
| topApprox | 3693 | 13 | — | 0090-elements-2.js |
| resultLines | 3707 | 7 | — | 0090-elements-2.js |
| hasUnits | 3715 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3721 | 7 | — | 0090-elements-2.js |
| numberNodes | 3731 | 41 | — | 0090-elements-2.js |
| plainInto | 3773 | 14 | — | 0090-elements-2.js |
| groupText | 3793 | 14 | — | 0090-elements-2.js |
| mathWords | 3811 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3875 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3906 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3943 | 7 | — | 0090-elements-2.js |
| showResult | 3950 | 20 | — | 0090-elements-2.js |
| showReply | 3970 | 1 | — | 0090-elements-2.js |
| fitLines | 3973 | 27 | — | 0090-elements-2.js |
| isMathWord | 4003 | 1 | — | 0090-elements-2.js |
| mathResult | 4006 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4147 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4148 | 6 | — | 0090-elements-2.js |
| endsOpen | 4155 | 1 | — | 0090-elements-2.js |
| localMessage | 4156 | 13 | — | 0090-elements-2.js |
| sayable | 4177 | 1 | — | 0090-elements-2.js |
| POLE | 4178 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4179 | 1 | — | 0090-elements-2.js |
| typedCall | 4181 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4192 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4204 | 1 | — | 0100-giac-1.js |
| casKind | 4205 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4224 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4236 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4246 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4256 | 10 | — | 0100-giac-1.js |
| casHint | 4267 | 13 | — | 0100-giac-1.js |
| casLoad | 4283 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4287 | 9 | — | 0100-giac-1.js |
| casFailText | 4298 | 1 | — | 0100-giac-1.js |
| casPlain | 4305 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4306 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4311 | 6 | — | 0100-giac-1.js |
| casSame | 4319 | 5 | — | 0100-giac-1.js |
| casNum | 4340 | 6 | — | 0100-giac-1.js |
| casClose | 4348 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4353 | 1 | — | 0100-giac-1.js |
| listOf | 4354 | 1 | — | 0100-giac-1.js |
| casCheck | 4355 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4463 | 5 | — | 0100-giac-1.js |
| casDefinite | 4473 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4525 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4557 | 23 | — | 0100-giac-1.js |
| topSplit | 4581 | 9 | — | 0100-giac-1.js |
| casAngled | 4596 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4602 | 12 | — | 0100-giac-1.js |
| casTry | 4614 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4749 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4770 | 58 | — | 0100-giac-1.js |
| topArgs | 4829 | 10 | — | 0100-giac-1.js |
| engineForm | 4843 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4844 | 46 | — | 0100-giac-1.js |
| exactAgain | 4901 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4912 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4949 | 15 | — | 0100-giac-1.js |
| quantityName | 4964 | 1 | — | 0100-giac-1.js |
| dimText | 4966 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4978 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4983 | 25 | — | 0100-giac-1.js |
| showPreview | 5016 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5028 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5029 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5030 | 36 | — | 0100-giac-1.js |
| inchHint | 5069 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5080 | 1 | — | 0100-giac-1.js |
| symbolNote | 5083 | 20 | — | 0100-giac-1.js |
| inchNote | 5103 | 11 | — | 0100-giac-1.js |
| cutMessage | 5115 | 6 | — | 0100-giac-1.js |
| commit | 5133 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5145 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5410 | 1 | — | 0100-giac-1.js |
| keptStale | 5411 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5413 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5417 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5424 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5468 | 19 | — | 0100-giac-1.js |
| releaseKept | 5489 | 31 | kept | 0100-giac-1.js |
| keptCut | 5526 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5574 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5598 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5608 | 16 | — | 0100-giac-1.js |
| definitionMade | 5624 | 28 | — | 0100-giac-1.js |
| setInput | 5652 | 8 | — | 0100-giac-1.js |
| hasAns | 5666 | 1 | — | 0110-giac-2.js |
| ansResolved | 5667 | 13 | — | 0110-giac-2.js |
| ansAgain | 5685 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5709 | 7 | — | 0110-giac-2.js |
| announce | 5741 | 7 | — | 0110-giac-2.js |
| formBoxes | 5774 | 1 | — | 0110-giac-2.js |
| cfRow | 5776 | 1 | — | 0110-giac-2.js |
| cfCol | 5777 | 1 | — | 0110-giac-2.js |
| cfOp | 5778 | 1 | — | 0110-giac-2.js |
| cfBig | 5779 | 1 | — | 0110-giac-2.js |
| cfT | 5780 | 1 | — | 0110-giac-2.js |
| cfLbl | 5781 | 1 | — | 0110-giac-2.js |
| textWidth | 5881 | 1 | — | 0110-giac-2.js |
| cfTeX | 5883 | 1 | — | 0110-giac-2.js |
| renderTeX | 5884 | 4 | — | 0110-giac-2.js |
| scanBox | 5892 | 11 | — | 0110-giac-2.js |
| boxText | 5904 | 5 | — | 0110-giac-2.js |
| isName | 5909 | 1 | — | 0110-giac-2.js |
| asUnknown | 5912 | 5 | — | 0110-giac-2.js |
| formUnknown | 5920 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5922 | 9 | — | 0110-giac-2.js |
| formVar | 5932 | 5 | — | 0110-giac-2.js |
| formValue | 5937 | 10 | — | 0110-giac-2.js |
| eqNames | 5948 | 4 | — | 0110-giac-2.js |
| countEq | 5952 | 1 | — | 0110-giac-2.js |
| formProblems | 5954 | 36 | — | 0110-giac-2.js |
| formMissing | 5991 | 9 | — | 0110-giac-2.js |
| openForm | 6001 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6124 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6186 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6210 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6260 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6264 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6299 | 7 | — | 0110-giac-2.js |
| showCellPos | 6306 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6311 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6339 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6349 | 1 | — | 0110-giac-2.js |
| buildEquations | 6350 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6384 | 2 | — | 0110-giac-2.js |
| removeEquation | 6386 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6397 | 6 | — | 0110-giac-2.js |
| eqSide | 6404 | 5 | — | 0110-giac-2.js |
| solveExpr | 6409 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6423 | 4 | — | 0110-giac-2.js |
| closeForm | 6427 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6439 | 4 | — | 0110-giac-2.js |
| focusBox | 6446 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6455 | 11 | — | 0110-giac-2.js |
| formEnter | 6469 | 17 | — | 0110-giac-2.js |
| formChanged | 6486 | 67 | — | 0110-giac-2.js |
| revealResult | 6557 | 14 | — | 0110-giac-2.js |
| formInsert | 6572 | 17 | — | 0110-giac-2.js |
| formCalculate | 6589 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6622 | 8 | — | 0110-giac-2.js |
| formRestore | 6630 | 8 | — | 0110-giac-2.js |
| formRemember | 6639 | 19 | — | 0110-giac-2.js |
| keepDraft | 6661 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6666 | 5 | — | 0110-giac-2.js |
| formStep | 6672 | 14 | — | 0110-giac-2.js |
| formClear | 6686 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6697 | 23 | — | 0110-giac-2.js |
| matrixCells | 6721 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6731 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6744 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6761 | 11 | — | 0110-giac-2.js |
| pasteValue | 6774 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6782 | 10 | — | 0110-giac-2.js |
| pastedValues | 6793 | 12 | — | 0110-giac-2.js |
| pasteText | 6807 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6813 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6880 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6889 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6918 | 27 | — | 0110-giac-2.js |
| parseBlock | 6945 | 17 | — | 0110-giac-2.js |
| formPaste | 6962 | 42 | — | 0110-giac-2.js |
| splitTop | 7006 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7017 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7060 | 8 | — | 0110-giac-2.js |
| hasX | 7074 | 1 | — | 0110-giac-2.js |
| r6 | 7075 | 1 | — | 0110-giac-2.js |
| eqVars | 7076 | 4 | — | 0110-giac-2.js |
| formGraphable | 7080 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7100 | 11 | — | 0110-giac-2.js |
| around | 7111 | 1 | — | 0110-giac-2.js |
| pairText | 7112 | 1 | — | 0110-giac-2.js |
| formGraph | 7113 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7197 | 11 | — | 0120-giac-3.js |
| plotSystem | 7209 | 15 | — | 0120-giac-3.js |
| matrixRows | 7235 | 15 | — | 0120-giac-3.js |
| graphRoute | 7250 | 32 | — | 0120-giac-3.js |
| graphOf | 7282 | 23 | — | 0120-giac-3.js |
| graphLabel | 7306 | 2 | — | 0120-giac-3.js |
| plottable | 7313 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7322 | 1 | — | 0120-giac-3.js |
| beforeClose | 7324 | 4 | — | 0120-giac-3.js |
| selectBox | 7330 | 17 | — | 0120-giac-3.js |
| firstPart | 7349 | 5 | — | 0120-giac-3.js |
| referenceParts | 7367 | 1 | — | 0120-giac-3.js |
| referenceText | 7368 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7369 | 1 | — | 0120-giac-3.js |
| lineRefs | 7371 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7372 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7394 | 16 | — | 0120-giac-3.js |
| rowValue | 7440 | 7 | — | 0120-giac-3.js |
| insertText | 7450 | 7 | — | 0120-giac-3.js |
| wrapValue | 7457 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7471 | 7 | — | 0120-giac-3.js |
| roundHowText | 7479 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7485 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7510 | 4 | — | 0120-giac-3.js |
| halfUlp | 7515 | 6 | — | 0120-giac-3.js |
| keptValue | 7528 | 7 | — | 0120-giac-3.js |
| applyUnc | 7537 | 10 | — | 0120-giac-3.js |
| settlePM | 7551 | 1 | — | 0120-giac-3.js |
| settleUnc | 7556 | 21 | — | 0120-giac-3.js |
| pmRight | 7595 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7596 | 1 | — | 0120-giac-3.js |
| lossKind | 7597 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7612 | 1 | — | 0120-giac-3.js |
| lossFound | 7615 | 17 | — | 0120-giac-3.js |
| settleLoss | 7634 | 31 | — | 0120-giac-3.js |
| lossPreview | 7667 | 6 | — | 0120-giac-3.js |
| decParts | 7675 | 6 | — | 0120-giac-3.js |
| sigDigits | 7682 | 1 | — | 0120-giac-3.js |
| roundSig | 7684 | 12 | — | 0120-giac-3.js |
| decAgree | 7697 | 7 | — | 0120-giac-3.js |
| curPrecision | 7705 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7709 | 1 | — | 0120-giac-3.js |
| ansBack | 7725 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7743 | 1 | — | 0120-giac-3.js |
| bigGet | 7749 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7752 | 1 | — | 0120-giac-3.js |
| bigTried | 7753 | 1 | — | 0120-giac-3.js |
| hpGet | 7754 | 1 | — | 0120-giac-3.js |
| selUnc | 7758 | 5 | — | 0120-giac-3.js |
| lineUsable | 7764 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7766 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7770 | 5 | — | 0120-giac-3.js |
| refApprox | 7776 | 12 | — | 0120-giac-3.js |
| refineRefs | 7792 | 31 | — | 0120-giac-3.js |
| askExact | 7829 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7836 | 10 | — | 0120-giac-3.js |
| knowSure | 7848 | 17 | — | 0120-giac-3.js |
| sureRefs | 7866 | 1 | — | 0120-giac-3.js |
| lineAgain | 7872 | 1 | — | 0120-giac-3.js |
| bigExact | 7873 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7915 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7927 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7933 | 4 | — | 0120-giac-3.js |
| insertResult | 7938 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7976 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7985 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7987 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7993 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7994 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8002 | 1 | — | 0120-giac-3.js |
| renderHistory | 8010 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8049 | 4 | — | 0120-giac-3.js |
| drawOlder | 8053 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8068 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8072 | 12 | — | 0120-giac-3.js |
| historyItem | 8085 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8148 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8174 | 16 | — | 0120-giac-3.js |
| oneItems | 8196 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8197 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8198 | 11 | — | 0120-giac-3.js |
| oneLines | 8209 | 14 | — | 0120-giac-3.js |
| edgeFade | 8225 | 6 | — | 0120-giac-3.js |
| fadeSel | 8235 | 1 | — | 0120-giac-3.js |
| fadesIn | 8236 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8249 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8258 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8284 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8335 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8336 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8344 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8378 | 92 | — | 0120-giac-3.js |
| functionOfX | 8473 | 8 | — | 0120-giac-3.js |
| outerParens | 8482 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8501 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8560 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8570 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8580 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8593 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8597 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8609 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8622 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8625 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8645 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8651 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8652 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8659 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8688 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8689 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8693 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8713 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8828 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8875 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9064 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9129 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9161 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9182 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10294 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10306 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10329 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10332 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10336 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10353 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10357 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10358 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10370 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10381 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10443 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10482 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10611 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10653 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10660 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10661 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10674 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10675 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10676 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10682 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10708 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10716 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10782 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10824 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10833 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10842 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10851 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10861 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10875 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10891 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10896 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10908 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10909 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10911 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10914 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10921 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10933 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10934 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10936 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10945 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10960 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10971 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10972 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10989 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11005 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11020 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11034 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11035 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11037 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11084 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11102 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11110 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11131 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11132 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11143 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11156 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11190 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11204 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11358 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11367 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11385 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11394 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11415 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11421 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11442 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11448 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11458 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11473 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11505 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11510 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11549 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11578 | 17 | — | 0150-a-line-of-the.js |
| panel | 11597 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11642 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11711 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11719 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11740 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11745 | 14 | — | 0160-examples.js |
| runStarter | 11759 | 6 | nextOpts | 0160-examples.js |
| useExample | 11909 | 5 | — | 0160-examples.js |
| openExamples | 11914 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11948 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11983 | 7 | — | 0170-catalogs.js |
| catName | 12027 | 1 | — | 0170-catalogs.js |
| openCatalog | 12146 | 73 | — | 0170-catalogs.js |
| catalogRow | 12219 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12253 | 11 | — | 0170-catalogs.js |
| useItem | 12264 | 5 | — | 0170-catalogs.js |
| unitText | 12306 | 5 | — | 0170-catalogs.js |
| loadSugData | 12311 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12318 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12346 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12362 | 15 | — | 0170-catalogs.js |
| unitsIn | 12379 | 14 | — | 0170-catalogs.js |
| unitNote | 12393 | 1 | — | 0170-catalogs.js |
| conversionChips | 12409 | 13 | — | 0170-catalogs.js |
| nameChips | 12424 | 40 | — | 0170-catalogs.js |
| unitCategory | 12465 | 4 | — | 0170-catalogs.js |
| showSuggest | 12469 | 11 | — | 0170-catalogs.js |
| applySuggest | 12481 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12502 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12544 | 62 | — | 0170-catalogs.js |
| argContext | 12611 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12629 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12665 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12693 | 1 | — | 0180-plot.js |
| topParts | 12695 | 12 | — | 0180-plot.js |
| topEquals | 12708 | 9 | — | 0180-plot.js |
| lineItems | 12720 | 28 | — | 0180-plot.js |
| equal2dKey | 12752 | 1 | — | 0180-plot.js |
| equal2dFor | 12753 | 9 | — | 0180-plot.js |
| plotItems | 12762 | 7 | — | 0180-plot.js |
| itemDefines | 12772 | 1 | — | 0180-plot.js |
| boxKind | 12786 | 1 | — | 0180-plot.js |
| tRange | 12788 | 1 | — | 0180-plot.js |
| sampleCurve | 12790 | 27 | — | 0180-plot.js |
| marchCells | 12819 | 48 | — | 0180-plot.js |
| gridAxis | 12867 | 1 | — | 0180-plot.js |
| computeImplicit | 12869 | 50 | — | 0180-plot.js |
| implicitWindow | 12920 | 8 | — | 0180-plot.js |
| shownExpr | 12931 | 1 | — | 0180-plot.js |
| setItems | 12932 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12973 | 1 | — | 0190-sliders.js |
| sliderLetters | 12975 | 13 | — | 0190-sliders.js |
| withSliders | 12989 | 4 | — | 0190-sliders.js |
| sliderOf | 12996 | 9 | — | 0190-sliders.js |
| sliderSet | 13005 | 5 | — | 0190-sliders.js |
| sliderValues | 13010 | 5 | — | 0190-sliders.js |
| sliderShown | 13015 | 1 | — | 0190-sliders.js |
| sliderBox | 13018 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13144 | 22 | — | 0190-sliders.js |
| sliderGif | 13168 | 39 | — | 0190-sliders.js |
| frameWithBand | 13208 | 12 | — | 0190-sliders.js |
| closedCurve | 13222 | 6 | — | 0190-sliders.js |
| selfCrossings | 13234 | 35 | — | 0190-sliders.js |
| crossesItself | 13269 | 38 | — | 0190-sliders.js |
| overlapShare | 13310 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13346 | 1 | — | 0190-sliders.js |
| curveValue | 13347 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13363 | 23 | — | 0190-sliders.js |
| computeCurves | 13386 | 12 | — | 0190-sliders.js |
| curvesBox | 13399 | 8 | — | 0190-sliders.js |
| drawCurves | 13407 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13427 | 10 | — | 0190-sliders.js |
| openPlot | 13437 | 204 | — | 0190-sliders.js |
| openPlotWith | 13649 | 30 | — | 0190-sliders.js |
| askEngine | 13685 | 4 | — | 0190-sliders.js |
| numValue | 13693 | 5 | — | 0190-sliders.js |
| exactText | 13699 | 4 | — | 0190-sliders.js |
| withoutC | 13706 | 8 | — | 0190-sliders.js |
| applyPending | 13715 | 45 | — | 0190-sliders.js |
| compute | 13760 | 98 | — | 0190-sliders.js |
| autoView | 13858 | 50 | — | 0190-sliders.js |
| ctlRoom | 13909 | 4 | — | 0190-sliders.js |
| withoutRoom | 13914 | 5 | — | 0190-sliders.js |
| gifRoom | 13920 | 5 | — | 0190-sliders.js |
| niceStep | 13925 | 6 | — | 0190-sliders.js |
| engineNum | 13932 | 3 | — | 0190-sliders.js |
| fmt | 13936 | 7 | — | 0190-sliders.js |
| gridValues | 13945 | 8 | — | 0190-sliders.js |
| viewOk | 13954 | 4 | — | 0190-sliders.js |
| draw | 13958 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14069 | 27 | — | 0190-sliders.js |
| shortValue | 14098 | 10 | — | 0190-sliders.js |
| zoom | 14108 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14139 | 134 | — | 0190-sliders.js |
| showPoint | 14273 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14299 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14347 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14348 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14353 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14369 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14373 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14374 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14389 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14418 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14428 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14449 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14501 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14505 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14512 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14523 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14534 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14545 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14570 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14585 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14606 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14620 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14639 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14659 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14672 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14699 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14701 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14706 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14729 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14748 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14771 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14777 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14785 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14804 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14835 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14847 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14860 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14862 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14867 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14873 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14874 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14876 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14877 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14884 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14902 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14929 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14997 | 62 | — | 0230-area.js |
| syncAreaBox | 15060 | 8 | — | 0230-area.js |
| setAreaOpen | 15070 | 11 | — | 0230-area.js |
| revToggled | 15083 | 11 | — | 0230-area.js |
| revFailed | 15102 | 6 | — | 0230-area.js |
| revLit | 15108 | 1 | — | 0230-area.js |
| revTo3d | 15109 | 25 | — | 0230-area.js |
| revHint | 15136 | 13 | — | 0230-area.js |
| revReady | 15151 | 7 | — | 0230-area.js |
| buildShapes | 15162 | 27 | — | 0230-area.js |
| buildShapes2d | 15189 | 1 | — | 0230-area.js |
| drawShape2d | 15192 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15203 | 23 | — | 0230-area.js |
| areaG | 15226 | 1 | — | 0230-area.js |
| areaTyped | 15230 | 1 | — | 0230-area.js |
| areaPairChanged | 15231 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15303 | 16 | — | 0230-area.js |
| findCrossings | 15323 | 34 | — | 0230-area.js |
| crossingsOver | 15360 | 12 | — | 0230-area.js |
| niceNumber | 15374 | 14 | — | 0230-area.js |
| short | 15388 | 1 | — | 0230-area.js |
| numberPart | 15390 | 4 | — | 0230-area.js |
| splitRoots | 15395 | 8 | — | 0230-area.js |
| computeArea | 15406 | 11 | — | 0230-area.js |
| areaKey | 15418 | 4 | — | 0230-area.js |
| showAreaMode | 15422 | 7 | — | 0230-area.js |
| setAreaMode | 15429 | 11 | — | 0230-area.js |
| revealArea | 15441 | 9 | — | 0230-area.js |
| computeAreaOnly | 15451 | 75 | — | 0230-area.js |
| seriesY | 15528 | 11 | — | 0230-area.js |
| drawArea | 15539 | 88 | — | 0230-area.js |
| fmtK | 15628 | 5 | — | 0230-area.js |
| revState | 15634 | 4 | — | 0230-area.js |
| revUndoable | 15638 | 12 | — | 0230-area.js |
| revRestore | 15650 | 7 | — | 0230-area.js |
| revOpen | 15658 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15677 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15678 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15680 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15685 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15697 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15700 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15714 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15748 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15755 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15763 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15783 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15793 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15797 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15852 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15854 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15992 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16019 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16100 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16244 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16276 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16289 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16305 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16306 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16308 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16320 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16333 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16340 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16344 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16355 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16561 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16578 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16744 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16762 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16765 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16789 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16809 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16816 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16841 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16854 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16920 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17034 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17069 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17082 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17112 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17134 | 1 | — | 0260-volume.js |
| shapeTo3d | 17136 | 7 | — | 0260-volume.js |
| buildVolume3d | 17143 | 143 | — | 0260-volume.js |
| volumeAuto | 17288 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17300 | 6 | — | 0260-volume.js |
| drawSphere | 17308 | 25 | — | 0260-volume.js |
| clearVolume | 17334 | 8 | — | 0260-volume.js |
| setVolumeShade | 17344 | 15 | — | 0260-volume.js |
| solidNow | 17367 | 7 | — | 0260-volume.js |
| showSolidValues | 17374 | 17 | — | 0260-volume.js |
| solidRefresh | 17392 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17397 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17404 | 30 | — | 0260-volume.js |
| volumeSetup | 17435 | 10 | — | 0260-volume.js |
| realRegion | 17455 | 10 | — | 0260-volume.js |
| findRealRegion | 17465 | 58 | — | 0260-volume.js |
| signChanges | 17524 | 9 | — | 0260-volume.js |
| polar | 17533 | 1 | — | 0260-volume.js |
| regionExpr | 17536 | 6 | — | 0260-volume.js |
| regionNumeric | 17544 | 10 | — | 0260-volume.js |
| regionDigits | 17555 | 1 | — | 0260-volume.js |
| regionExact | 17561 | 1 | — | 0260-volume.js |
| regionIntegral | 17564 | 9 | — | 0260-volume.js |
| aboutValue | 17574 | 1 | — | 0260-volume.js |
| computeVolume | 17577 | 32 | — | 0260-volume.js |
| encOffer | 17612 | 9 | — | 0260-volume.js |
| computeSurface | 17623 | 64 | — | 0260-volume.js |
| encD | 17710 | 1 | — | 0260-volume.js |
| encGrid | 17712 | 5 | — | 0260-volume.js |
| encParts | 17718 | 22 | — | 0260-volume.js |
| encEdge | 17742 | 14 | — | 0260-volume.js |
| nearSimples | 17757 | 12 | — | 0260-volume.js |
| nearSimple | 17769 | 1 | — | 0260-volume.js |
| shiftSq | 17771 | 1 | — | 0260-volume.js |
| encValues | 17773 | 1 | — | 0260-volume.js |
| encRound | 17775 | 39 | — | 0260-volume.js |
| encRect | 17816 | 33 | — | 0260-volume.js |
| encSum | 17851 | 28 | — | 0260-volume.js |
| encNumeric | 17881 | 6 | — | 0260-volume.js |
| encText | 17888 | 12 | — | 0260-volume.js |
| encExpr | 17902 | 13 | — | 0260-volume.js |
| encIntegral | 17917 | 20 | — | 0260-volume.js |
| encRegion | 17940 | 34 | — | 0260-volume.js |
| computeEnclosed | 17975 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18065 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18066 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18079 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18091 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18112 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18114 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18213 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18285 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18302 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18302 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18304 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18311 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18326 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18334 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18340 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18374 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18384 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18396 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18480 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18486 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18495 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18568 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18570 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18579 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18604 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18635 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18701 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18721 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18734 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18745 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18746 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18752 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18802 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18803 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18809 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18833 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18842 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18873 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18880 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18883 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18890 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18908 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18912 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18936 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18943 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18948 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18949 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19133 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19146 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19196 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19204 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19220 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19254 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19272 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19273 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19280 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19286 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19298 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19303 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19318 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19337 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19358 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19408 | 10 | — | 0290-3d-plot-1.js |
| labText | 19419 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19422 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19423 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19434 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19449 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19454 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19473 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19488 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19517 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19519 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19521 | 1 | — | 0290-3d-plot-1.js |
| digits | 19523 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19533 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19537 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19544 | 29 | — | 0290-3d-plot-1.js |
| digText | 19574 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19583 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19585 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19587 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19591 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19603 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19683 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19692 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19708 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19715 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19888 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19915 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19944 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19965 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19977 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19990 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20003 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20063 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20066 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20095 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20173 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20204 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20246 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20292 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20299 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20305 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20314 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20319 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20325 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20326 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20327 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20331 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20332 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20333 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20341 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20393 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20417 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20474 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20504 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20535 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20559 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20566 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20621 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20628 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20839 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20858 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20901 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20904 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20905 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20907 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20911 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20917 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21032 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21081 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21101 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21236 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21249 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21306 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21427 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21592 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21635 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21835 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21856 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21858 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21869 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21888 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21919 | 1 | — | 0310-3d-plot-3.js |
| pp | 21921 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21924 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21931 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21941 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21948 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21986 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22026 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22034 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22041 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22071 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22073 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22080 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22097 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22111 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22186 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22301 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22371 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22400 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22453 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22478 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22537 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22549 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22801 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22805 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23588 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23601 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23622 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23653 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23876 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23885 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23886 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23888 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23891 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23892 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23898 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23910 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23923 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23956 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23970 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23990 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24013 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24037 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24058 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24073 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24093 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24119 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24129 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24152 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24165 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24191 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24721 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24727 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24729 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24748 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24806 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24810 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24816 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24824 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24836 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25039 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25042 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25045 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25046 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25047 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25073 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25080 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25092 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25101 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25121 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25144 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25150 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25154 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25173 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25211 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25255 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25289 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25291 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25292 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25298 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25300 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25312 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25325 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25337 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25348 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25367 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25380 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25402 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25409 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25421 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25426 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25471 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25499 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25514 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25551 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25619 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25832 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25857 | 14 | — | 0380-user-definitions.js |
| noteNames | 25872 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25888 | 26 | — | 0380-user-definitions.js |
| renameDef | 25918 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25927 | 1 | — | 0380-user-definitions.js |
| openDefs | 25928 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26075 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26083 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26102 | 9 | — | 0390-exchange-rates.js |
| openRates | 26111 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26145 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26155 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26156 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26165 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26176 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26186 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26230 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26251 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26263 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26276 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26289 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26290 | 28 | — | 0400-history-search-selection.js |
| selKey | 26323 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26324 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26348 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26373 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26381 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26409 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26417 | 12 | — | 0400-history-search-selection.js |
| selMore | 26429 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26502 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26507 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26519 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26520 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26536 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26545 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26570 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26595 | 12 | — | 0410-memory-keys.js |
| showMemory | 26607 | 6 | — | 0410-memory-keys.js |
| memOp | 26619 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26636 | 3 | — | 0410-memory-keys.js |
| memAdd | 26639 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26689 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26706 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26716 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26722 | 5 | — | 0420-what-is-new.js |
| closeNews | 26729 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26730 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26775 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26798 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26802 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26813 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26815 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26844 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26854 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26859 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26868 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26918 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26920 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26936 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26945 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26954 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26972 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26994 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27012 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27021 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27038 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27041 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27047 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27056 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27077 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27101 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27122 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27123 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27137 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27143 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27149 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27164 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27268 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27275 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27303 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27309 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27318 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27325 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27334 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27339 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27344 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27345 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27346 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27355 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27360 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27371 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27378 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27402 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27405 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27422 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27453 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27460 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27463 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27466 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27470 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27481 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27500 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27719 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27737 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27739 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27747 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27750 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27759 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27766 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27773 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27801 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27802 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27806 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27818 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27832 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27894 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27927 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28016 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28029 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28062 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28125 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28127 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28163 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28196 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28209 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28223 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28284 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28294 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28304 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28407 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28482 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28532 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28605 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28645 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28650 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28656 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28714 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28721 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28723 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28744 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28745 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28747 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28750 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28751 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28797 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28812 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28816 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28822 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28828 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28874 | 1 | — | 0450-conversion.js |
| fuelFrom | 28875 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28878 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28897 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28899 | 5 | — | 0460-statistics-1.js |
| statNum | 28905 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28920 | 5 | — | 0460-statistics-1.js |
| statVal | 28929 | 4 | — | 0460-statistics-1.js |
| statPlain | 28941 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28952 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28964 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28976 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28989 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28996 | 4 | — | 0460-statistics-1.js |
| statMedian | 29006 | 1 | — | 0460-statistics-1.js |
| statSum | 29010 | 5 | — | 0460-statistics-1.js |
| statOne | 29016 | 17 | — | 0460-statistics-1.js |
| allSame | 29036 | 1 | — | 0460-statistics-1.js |
| statLine | 29039 | 17 | — | 0460-statistics-1.js |
| statR2 | 29058 | 10 | — | 0460-statistics-1.js |
| statModels | 29069 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29188 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29198 | 14 | — | 0460-statistics-1.js |
| slipKey | 29240 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29242 | 155 | — | 0460-statistics-1.js |
| importDecode | 29412 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29429 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29450 | 7 | — | 0460-statistics-1.js |
| importParse | 29458 | 33 | — | 0460-statistics-1.js |
| importFailText | 29491 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29502 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29517 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29592 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29616 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29622 | 2 | — | 0460-statistics-1.js |
| noteWord | 29626 | 1 | — | 0460-statistics-1.js |
| noteUses | 29628 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29642 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30318 | 9 | — | 0460-statistics-1.js |
| DISTS | 30328 | 7 | — | 0460-statistics-1.js |
| distCheck | 30337 | 7 | — | 0460-statistics-1.js |
| distPdf | 30345 | 14 | — | 0460-statistics-1.js |
| distMoments | 30380 | 7 | — | 0470-statistics-2.js |
| distRange | 30387 | 8 | — | 0470-statistics-2.js |
| distExpr | 30401 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30418 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30461 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30489 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30505 | 8 | — | 0470-statistics-2.js |
| tickNum | 30513 | 1 | — | 0470-statistics-2.js |
| binStep | 30517 | 10 | — | 0470-statistics-2.js |
| statPoly | 30528 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30549 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30551 | 1 | — | 0470-statistics-2.js |
| statsNow | 30557 | 1 | — | 0470-statistics-2.js |
| statsWith | 30564 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30576 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30599 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30613 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31351 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31736 | 1 | — | 0480-tools-1.js |
| toolMatches | 31737 | 6 | — | 0480-tools-1.js |
| toolTexts | 31748 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31761 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31770 | 4 | — | 0480-tools-1.js |
| toolMoment | 31779 | 1 | — | 0480-tools-1.js |
| toolCopy | 31780 | 1 | — | 0480-tools-1.js |
| toolKeep | 31781 | 1 | — | 0480-tools-1.js |
| toolMemo | 31783 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31784 | 1 | — | 0480-tools-1.js |
| itApi | 31785 | 8 | — | 0480-tools-1.js |
| loadCAD | 31794 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31800 | 4 | — | 0480-tools-1.js |
| cadApi | 31804 | 12 | — | 0480-tools-1.js |
| openCAD | 31816 | 4 | — | 0480-tools-1.js |
| pickCad | 31822 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31847 | 8 | — | 0480-tools-1.js |
| cadArrived | 31855 | 26 | — | 0480-tools-1.js |
| loadAR | 31882 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31885 | 4 | — | 0480-tools-1.js |
| arApi | 31891 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31898 | 3 | — | 0480-tools-1.js |
| loadTech | 31904 | 4 | — | 0480-tools-1.js |
| jsonOf | 31908 | 1 | — | 0480-tools-1.js |
| techApi | 31909 | 23 | — | 0480-tools-1.js |
| openTech | 31932 | 3 | — | 0480-tools-1.js |
| addToolLine | 31937 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31951 | 1 | — | 0480-tools-1.js |
| itKindOf | 31956 | 15 | — | 0480-tools-1.js |
| itWork | 31971 | 4 | — | 0480-tools-1.js |
| itPreview | 31976 | 8 | — | 0480-tools-1.js |
| itCommit | 31985 | 8 | — | 0480-tools-1.js |
| updateItBand | 31996 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32012 | 3 | — | 0480-tools-1.js |
| useTool | 32015 | 11 | — | 0480-tools-1.js |
| toolRow | 32026 | 5 | — | 0480-tools-1.js |
| openTools | 32031 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32097 | 2 | — | 0480-tools-1.js |
| PV | 32100 | 23 | — | 0480-tools-1.js |
| PHYS | 32125 | 144 | — | 0480-tools-1.js |
| sigDigits | 32270 | 8 | — | 0480-tools-1.js |
| sigRound | 32280 | 13 | — | 0480-tools-1.js |
| unitShow | 32294 | 1 | — | 0480-tools-1.js |
| supNum | 32295 | 1 | — | 0480-tools-1.js |
| unitDim | 32298 | 8 | — | 0480-tools-1.js |
| physValue | 32308 | 14 | — | 0480-tools-1.js |
| physParse | 32323 | 6 | — | 0480-tools-1.js |
| physSolve | 32330 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32371 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32572 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32573 | 1 | — | 0480-tools-1.js |
| prRng | 32576 | 5 | — | 0480-tools-1.js |
| prGcd | 32581 | 1 | — | 0480-tools-1.js |
| prQ | 32582 | 1 | — | 0480-tools-1.js |
| prQtext | 32583 | 1 | — | 0480-tools-1.js |
| prPoly | 32586 | 9 | — | 0480-tools-1.js |
| prMake | 32596 | 75 | — | 0480-tools-1.js |
| prSteps | 32672 | 1 | — | 0480-tools-1.js |
| prAsk | 32673 | 6 | — | 0480-tools-1.js |
| prAnswer | 32680 | 8 | — | 0480-tools-1.js |
| prParts | 32689 | 7 | — | 0480-tools-1.js |
| prJudge | 32697 | 23 | — | 0480-tools-1.js |
| prHint | 32721 | 11 | — | 0480-tools-1.js |
| prRedo | 32732 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32733 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32734 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32738 | 2 | — | 0480-tools-1.js |
| prIsIT | 32740 | 1 | — | 0480-tools-1.js |
| prSub | 32741 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32742 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32743 | 76 | — | 0480-tools-1.js |
| prAskIT | 32819 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32845 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32857 | 18 | — | 0480-tools-1.js |
| prHintIT | 32876 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32904 | 32 | — | 0480-tools-1.js |
| itGoName | 33052 | 6 | — | 0490-tools-2.js |
| itGo | 33058 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33063 | 23 | — | 0490-tools-2.js |
| openITIndex | 33086 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33100 | 13 | — | 0490-tools-2.js |
| prPrint | 33113 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33123 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33233 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33317 | 1 | — | 0490-tools-2.js |
| cardOf | 33326 | 1 | — | 0490-tools-2.js |
| levelName | 33327 | 1 | — | 0490-tools-2.js |
| openLearn | 33328 | 30 | — | 0490-tools-2.js |
| cardGraph | 33359 | 34 | — | 0490-tools-2.js |
| cardExample | 33397 | 18 | — | 0490-tools-2.js |
| cardSection | 33415 | 1 | — | 0490-tools-2.js |
| symLearned | 33432 | 1 | — | 0490-tools-2.js |
| symDictInto | 33433 | 26 | — | 0490-tools-2.js |
| symExample | 33463 | 7 | — | 0490-tools-2.js |
| symSlider | 33471 | 25 | — | 0490-tools-2.js |
| openSymCard | 33497 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33524 | 33 | — | 0490-tools-2.js |
| openCard | 33558 | 34 | — | 0490-tools-2.js |
| autoArgs | 33593 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33603 | 27 | — | 0490-tools-2.js |
| keyWhere | 33634 | 8 | — | 0490-tools-2.js |
| howShown | 33642 | 1 | — | 0490-tools-2.js |
| howGo | 33643 | 1 | — | 0490-tools-2.js |
| howRow | 33644 | 9 | — | 0490-tools-2.js |
| cardForLine | 33654 | 24 | — | 0490-tools-2.js |
| cardKeys | 33679 | 1 | — | 0490-tools-2.js |
| cardHow | 33684 | 7 | — | 0490-tools-2.js |
| lsE | 33692 | 1 | — | 0490-tools-2.js |
| lsS | 33693 | 1 | — | 0490-tools-2.js |
| lessonFill | 33704 | 10 | — | 0490-tools-2.js |
| prHow | 33715 | 1 | — | 0490-tools-2.js |
| unitSheet | 33718 | 10 | — | 0490-tools-2.js |
| newestLine | 33731 | 1 | — | 0490-tools-2.js |
| openToolId | 33732 | 1 | — | 0490-tools-2.js |
| open3dTry | 33733 | 7 | — | 0490-tools-2.js |
| needLine | 33740 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33741 | 36 | — | 0490-tools-2.js |
| openAppCard | 33777 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33796 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33801 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33809 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33821 | 8 | — | 0500-lists.js |
| openLists | 33829 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33839 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33905 | 2 | — | 0510-result-actions.js |
| copyActs | 33907 | 1 | — | 0510-result-actions.js |
| valueSheet | 33908 | 6 | — | 0510-result-actions.js |
| resultSheet | 33922 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33935 | 7 | — | 0510-result-actions.js |
| keepResult | 33949 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34122 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34327 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34364 | 11 | — | 0520-settings.js |
| fitBar | 34381 | 8 | — | 0520-settings.js |
| fitEntry | 34399 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34415 | 10 | — | 0520-settings.js |
| precisionSheet | 34426 | 14 | — | 0520-settings.js |
| cycle | 34440 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34466 | 5 | — | 0530-about.js |
| shareApp | 34472 | 6 | — | 0530-about.js |
| sendFeedback | 34480 | 9 | — | 0530-about.js |
| openAbout | 34489 | 51 | — | 0530-about.js |
| loadLicenses | 34541 | 10 | — | 0530-about.js |
| openLicenses | 34551 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34581 | 1 | — | 0540-pro.js |
| proPrompt | 34587 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34624 | 5 | — | 0540-pro.js |
| openTerms | 34632 | 1 | — | 0540-pro.js |
| cautionLine | 34638 | 4 | — | 0540-pro.js |
| joinSentences | 34643 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34648 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34660 | 1 | — | 0540-pro.js |
| PRO_LINE | 34662 | 24 | — | 0540-pro.js |
| PRO_INFO | 34687 | 32 | — | 0540-pro.js |
| proFeatures | 34723 | 7 | — | 0540-pro.js |
| proIco | 34753 | 6 | — | 0540-pro.js |
| freeFeatures | 34760 | 6 | — | 0540-pro.js |
| openPro | 34766 | 7 | — | 0540-pro.js |
| proStrip | 34777 | 18 | — | 0540-pro.js |
| fillPro | 34795 | 78 | — | 0540-pro.js |
| buyPro | 34873 | 4 | — | 0540-pro.js |
| restorePro | 34877 | 5 | — | 0540-pro.js |
| proChanged | 34883 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34899 | 30 | — | 0550-export.js |
| plainNumber | 34934 | 4 | — | 0550-export.js |
| clearHistImport | 34946 | 4 | histImport | 0550-export.js |
| importHistory | 34950 | 6 | histImport | 0550-export.js |
| csvContext | 34971 | 6 | — | 0550-export.js |
| readContext | 34977 | 13 | — | 0550-export.js |
| mapSnapshot | 34990 | 1 | — | 0550-export.js |
| fitFormOk | 34995 | 1 | — | 0550-export.js |
| histArith | 35001 | 28 | — | 0550-export.js |
| histValueOk | 35029 | 1 | — | 0550-export.js |
| histDec | 35037 | 1 | — | 0550-export.js |
| histKindCell | 35045 | 1 | — | 0550-export.js |
| histValueCell | 35052 | 1 | — | 0550-export.js |
| histSolFits | 35055 | 9 | — | 0550-export.js |
| histValueFits | 35067 | 21 | — | 0550-export.js |
| histToolFromFile | 35092 | 15 | — | 0550-export.js |
| histKeyExpr | 35108 | 1 | — | 0550-export.js |
| histFromComma | 35110 | 7 | — | 0550-export.js |
| histFromFile | 35121 | 6 | — | 0550-export.js |
| histExprFromFile | 35130 | 4 | — | 0550-export.js |
| histMinute | 35136 | 1 | — | 0550-export.js |
| histFileSame | 35149 | 23 | — | 0550-export.js |
| histAnswerKey | 35175 | 6 | — | 0550-export.js |
| histSameLine | 35184 | 2 | — | 0550-export.js |
| renumberRead | 35190 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35205 | 6 | — | 0550-export.js |
| parseHistoryFile | 35212 | 91 | — | 0550-export.js |
| histCsvKey | 35328 | 1 | — | 0550-export.js |
| readHistoryFile | 35337 | 85 | histPinned | 0550-export.js |
| historyFileText | 35426 | 1 | — | 0550-export.js |
| exportHistory | 35429 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35460 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35465 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35473 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35483 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35489 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35498 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35516 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35546 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35569 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35576 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35611 | 7 | — | 0570-back-pause.js |
| resetKeys | 35622 | 5 | — | 0570-back-pause.js |
| resetSheet | 35627 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35652 | 12 | — | 0570-back-pause.js |
| undoReady | 35666 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35670 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35672 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35675 | 7 | — | 0570-back-pause.js |
| resetAll | 35682 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35712 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35721 | 23 | — | 0570-back-pause.js |
| defsOf | 35744 | 1 | — | 0570-back-pause.js |
| namesGone | 35746 | 10 | — | 0570-back-pause.js |
| putBackLater | 35759 | 7 | — | 0570-back-pause.js |
| lostSheet | 35768 | 10 | — | 0570-back-pause.js |
| resetUndo | 35778 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35839 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35848 | 4 | — | 0570-back-pause.js |
| plainObj | 35852 | 1 | — | 0570-back-pause.js |
| keptInner | 35854 | 1 | — | 0570-back-pause.js |
| nameOk | 35856 | 1 | — | 0570-back-pause.js |
| textOk | 35857 | 1 | — | 0570-back-pause.js |
| defVarOk | 35858 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35859 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35862 | 2 | — | 0570-back-pause.js |
| backupValue | 35865 | 56 | — | 0570-back-pause.js |
| backupCheck | 35924 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35973 | 4 | — | 0570-back-pause.js |
| utf8Size | 35998 | 10 | — | 0570-back-pause.js |
| megabytes | 36008 | 1 | — | 0570-back-pause.js |
| groupedInt | 36009 | 1 | — | 0570-back-pause.js |
| backupOver | 36011 | 35 | — | 0570-back-pause.js |
| backupData | 36047 | 24 | — | 0570-back-pause.js |
| backupExport | 36071 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36108 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36122 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36140 | 13 | — | 0570-back-pause.js |
| backupArrived | 36154 | 7 | — | 0570-back-pause.js |
| backupSheet | 36162 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36192 | 1 | — | 0570-back-pause.js |
| defineEach | 36194 | 12 | — | 0570-back-pause.js |
| backupApply | 36206 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36257 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36258 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36291 | 3 | — | 0580-boot.js |
| activeSkin | 36294 | 1 | — | 0580-boot.js |
| skinFace | 36296 | 6 | — | 0580-boot.js |
| openSettingAt | 36303 | 8 | — | 0580-boot.js |
| openThemes | 36312 | 5 | — | 0580-boot.js |
| closeSkinTip | 36322 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36323 | 21 | skinTip | 0580-boot.js |
| tellBars | 36347 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36357 | 7 | — | 0580-boot.js |
| addKeyHint | 36365 | 4 | — | 0580-boot.js |
| syncKeyHints | 36369 | 6 | — | 0580-boot.js |
| fitKeyHints | 36377 | 13 | — | 0580-boot.js |
| applyTheme | 36391 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36422 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36446 | 20 | — | 0580-boot.js |
| chooseLanguage | 36469 | 5 | — | 0580-boot.js |
| langAutoLabel | 36475 | 5 | — | 0580-boot.js |
| langAutoNote | 36480 | 1 | — | 0580-boot.js |
| setLanguage | 36481 | 25 | — | 0580-boot.js |
| boot | 36530 | 28 | — | 0580-boot.js |
| startupMark | 36563 | 8 | — | 0580-boot.js |
| startEngine | 36571 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
