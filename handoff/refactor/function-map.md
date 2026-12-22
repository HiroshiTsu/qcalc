# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,640、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22818 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30626 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29655 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24204 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22562 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5161 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27513 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25632 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34135 | 205 | settings | 0520-settings.js |
| openPlot | 13450 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16368 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24849 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21648 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32384 | 193 | tools | 0480-tools-1.js |
| openWhole | 8888 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18962 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31364 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20641 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19728 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16591 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21440 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29255 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11217 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25941 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32138 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17156 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16113 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15867 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14152 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21114 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11379 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1630 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2621 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27747 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1504 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10640 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1637 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2127 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2362 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26114 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8022 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2586 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26242 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29528 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1634 | 46 | 2 | keepLine, releaseKept |
| histSel | 1612 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1639 | 7 | 2 | liveCell, liveCellOff |
| page | 1921 | 7 | 2 | setPage, settingsChanged |
| sugData | 12293 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36268 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1612 | 4 | 2 | closeNews, showNews |
| memory | 1614 | 4 | 2 | memAdd, memOp |
| fromBand | 1640 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 521 | 3 | 2 | ansAgain, ansBack |
| committing | 5138 | 3 | 2 | commit, commitWork |
| stopping | 5138 | 3 | 2 | commit, commitWork |
| skinTip | 36333 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1612 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1639 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1710 | 2 | 2 | autoFold, foldKeys |
| refitT | 696 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 777 | 1 | 2 | openSettings, saveSettings |
| livePending | 1638 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5138 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11752 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12293 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34955 | 1 | 2 | clearHistImport, importHistory |
| S | 745 | 79 | 1 | openSettings |
| NF | 816 | 45 | 1 | applyNumFmt |
| commaMode | 816 | 35 | 1 | applyNumFmt |
| engineReady | 3181 | 11 | 1 | startEngine |
| ansNos | 1521 | 8 | 1 | setAnsNos |
| PRO | 1071 | 6 | 1 | proChanged |
| keysFolded | 2171 | 6 | 1 | foldKeys |
| dualKeys | 2127 | 5 | 1 | applyDualKeys |
| histTouching | 1653 | 4 | 1 | histTouchEnd |
| rpnKeys | 2080 | 4 | 1 | buildKeypad |
| digitsSeen | 26957 | 4 | 1 | digitsMark |
| histReveal | 1643 | 3 | 1 | revealHistLine |
| pinch | 1770 | 3 | 1 | bindPinch |
| engineName | 34468 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 531 | 2 | 1 | setAnsFromPage |
| liveRes | 1638 | 2 | 1 | showPreview |
| progEl | 2299 | 2 | 1 | progBand |
| previewTimer | 3181 | 2 | 1 | exprChanged |
| busyTimer | 5138 | 2 | 1 | commitWork |
| flashTimer | 5432 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 696 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 537 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 674 | 1 | — | 0040-settings.js |
| clampText | 675 | 1 | — | 0040-settings.js |
| textFactor | 676 | 1 | — | 0040-settings.js |
| textScale | 677 | 1 | — | 0040-settings.js |
| histScale | 678 | 1 | — | 0040-settings.js |
| wrapMode | 686 | 1 | — | 0040-settings.js |
| wrapChars | 687 | 1 | — | 0040-settings.js |
| applyWrap | 688 | 5 | — | 0040-settings.js |
| applyTextSize | 697 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 713 | 5 | refitT | 0040-settings.js |
| setTextFactor | 720 | 8 | — | 0040-settings.js |
| saveSettings | 778 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 798 | 4 | — | 0050-number-format.js |
| localeFormat | 805 | 11 | — | 0050-number-format.js |
| groupLike | 823 | 14 | — | 0050-number-format.js |
| applyNumFmt | 838 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 868 | 13 | — | 0050-number-format.js |
| isDigit | 881 | 1 | — | 0050-number-format.js |
| ungroupDots | 887 | 4 | — | 0050-number-format.js |
| toInternal | 891 | 10 | — | 0050-number-format.js |
| toDisplay | 902 | 8 | — | 0050-number-format.js |
| mathSource | 926 | 13 | — | 0050-number-format.js |
| commaMath | 940 | 17 | — | 0050-number-format.js |
| decSign | 958 | 1 | — | 0050-number-format.js |
| digitSpaces | 970 | 22 | — | 0050-number-format.js |
| groupedRun | 995 | 11 | — | 0050-number-format.js |
| inverseProblem | 1009 | 7 | — | 0050-number-format.js |
| treeProblem | 1018 | 9 | — | 0050-number-format.js |
| formatProblem | 1027 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1072 | 8 | — | 0060-pro.js |
| proOffered | 1080 | 1 | — | 0060-pro.js |
| hasPro | 1081 | 1 | — | 0060-pro.js |
| proGate | 1152 | 6 | — | 0060-pro.js |
| maxPrecision | 1158 | 1 | — | 0060-pro.js |
| try3dLeft | 1168 | 4 | — | 0060-pro.js |
| can3d | 1172 | 1 | — | 0060-pro.js |
| may3d | 1174 | 1 | — | 0060-pro.js |
| open3dOk | 1176 | 6 | — | 0060-pro.js |
| startTry3d | 1182 | 6 | — | 0060-pro.js |
| endTry3d | 1189 | 7 | — | 0060-pro.js |
| showTry3d | 1196 | 1 | — | 0060-pro.js |
| trycadLeft | 1201 | 1 | — | 0060-pro.js |
| trycadMark | 1205 | 1 | — | 0060-pro.js |
| trycadWasOn | 1206 | 1 | — | 0060-pro.js |
| cadOk | 1207 | 12 | — | 0060-pro.js |
| endTrycad | 1219 | 6 | — | 0060-pro.js |
| left3d | 1227 | 6 | — | 0060-pro.js |
| reviewApi | 1257 | 4 | — | 0060-pro.js |
| reviewRec | 1261 | 1 | — | 0060-pro.js |
| installTime | 1269 | 6 | — | 0060-pro.js |
| reviewWhy | 1276 | 22 | — | 0060-pro.js |
| reviewMoment | 1299 | 6 | — | 0060-pro.js |
| askReview | 1305 | 6 | — | 0060-pro.js |
| reviewNote | 1311 | 1 | — | 0060-pro.js |
| noteUse | 1317 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1322 | 9 | — | 0060-pro.js |
| reviewDone | 1332 | 7 | — | 0060-pro.js |
| decimalsOnly | 1346 | 1 | — | 0060-pro.js |
| optsFor | 1347 | 4 | — | 0060-pro.js |
| addNotes | 1354 | 4 | — | 0060-pro.js |
| exactBeside | 1361 | 4 | — | 0060-pro.js |
| plainerForms | 1365 | 16 | — | 0060-pro.js |
| engineOpts | 1381 | 7 | — | 0060-pro.js |
| timeLimit | 1411 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1429 | 14 | — | 0070-history.js |
| histLineCheck | 1469 | 16 | — | 0070-history.js |
| validAnsNo | 1485 | 1 | — | 0070-history.js |
| histNoOf | 1503 | 1 | — | 0070-history.js |
| numberLines | 1506 | 6 | histNo | 0070-history.js |
| ansSkip | 1520 | 1 | — | 0070-history.js |
| setAnsNos | 1529 | 4 | ansNos | 0070-history.js |
| ansOf | 1535 | 13 | — | 0070-history.js |
| ansFollowHistory | 1550 | 12 | — | 0070-history.js |
| ansNowIndex | 1563 | 6 | — | 0070-history.js |
| toAsk | 1584 | 1 | — | 0070-history.js |
| askUses | 1585 | 16 | — | 0070-history.js |
| saveHistoryNow | 1602 | 1 | — | 0070-history.js |
| trimHistory | 1605 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1664 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1670 | 1 | — | 0080-elements-1.js |
| histUser | 1671 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1672 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1698 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1713 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1724 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1746 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1752 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1771 | 1 | — | 0080-elements-1.js |
| pinchApply | 1774 | 9 | — | 0080-elements-1.js |
| freezeLong | 1787 | 9 | — | 0080-elements-1.js |
| thawLong | 1796 | 1 | — | 0080-elements-1.js |
| bindPinch | 1797 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1907 | 1 | — | 0080-elements-1.js |
| makeKey | 1946 | 44 | — | 0080-elements-1.js |
| bindPress | 1993 | 26 | — | 0080-elements-1.js |
| openVarPop | 2022 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2036 | 1 | — | 0080-elements-1.js |
| symPage | 2040 | 23 | — | 0080-elements-1.js |
| symFields | 2064 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2081 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2129 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2152 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2153 | 12 | — | 0080-elements-1.js |
| foldKeys | 2172 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2188 | 35 | — | 0080-elements-1.js |
| setPage | 2223 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2236 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2249 | 9 | — | 0080-elements-1.js |
| progOn | 2269 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2270 | 4 | — | 0080-elements-1.js |
| progType | 2275 | 7 | — | 0080-elements-1.js |
| progInt | 2283 | 5 | — | 0080-elements-1.js |
| progParts | 2288 | 11 | — | 0080-elements-1.js |
| progBand | 2300 | 10 | progEl | 0080-elements-1.js |
| progSave | 2310 | 1 | — | 0080-elements-1.js |
| rpnClean | 2326 | 9 | — | 0080-elements-1.js |
| rpnItem | 2336 | 8 | — | 0080-elements-1.js |
| rpnLine | 2345 | 1 | — | 0080-elements-1.js |
| rpnFill | 2347 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2354 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2361 | 1 | — | 0080-elements-1.js |
| rpnSave | 2363 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2364 | 1 | — | 0080-elements-1.js |
| rpnKey | 2368 | 7 | — | 0080-elements-1.js |
| rpnArg | 2378 | 14 | — | 0080-elements-1.js |
| rpnWork | 2395 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2405 | 1 | — | 0080-elements-1.js |
| rpnTake | 2406 | 15 | — | 0080-elements-1.js |
| rpnOp | 2421 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2446 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2457 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2468 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2474 | 7 | — | 0080-elements-1.js |
| rpnShown | 2485 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2498 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2529 | 6 | — | 0080-elements-1.js |
| progRefresh | 2536 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2541 | 37 | — | 0080-elements-1.js |
| offerUndo | 2587 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2592 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2610 | 8 | — | 0080-elements-1.js |
| tgt | 2622 | 1 | — | 0080-elements-1.js |
| targetChanged | 2623 | 1 | — | 0080-elements-1.js |
| boxSelected | 2625 | 1 | — | 0080-elements-1.js |
| insert | 2626 | 32 | — | 0080-elements-1.js |
| naturalKey | 2663 | 17 | — | 0080-elements-1.js |
| naturalMove | 2682 | 11 | — | 0080-elements-1.js |
| mlOn | 2700 | 1 | — | 0080-elements-1.js |
| mlSetup | 2711 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2740 | 1 | — | 0080-elements-1.js |
| mlFromField | 2743 | 12 | — | 0080-elements-1.js |
| mlChanged | 2756 | 12 | — | 0080-elements-1.js |
| mlWords | 2769 | 5 | — | 0080-elements-1.js |
| mlTeX | 2779 | 15 | — | 0080-elements-1.js |
| mlInsert | 2795 | 11 | — | 0080-elements-1.js |
| mlAction | 2807 | 9 | — | 0080-elements-1.js |
| action | 2816 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2906 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3024 | 14 | — | 0080-elements-1.js |
| autosize | 3038 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3060 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3067 | 15 | — | 0080-elements-1.js |
| revealX | 3082 | 15 | — | 0080-elements-1.js |
| focusExpr | 3097 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3115 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3148 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3164 | 7 | — | 0090-elements-2.js |
| normalizeField | 3171 | 7 | — | 0090-elements-2.js |
| noteField | 3188 | 9 | — | 0090-elements-2.js |
| stepField | 3197 | 13 | — | 0090-elements-2.js |
| syncTyping | 3212 | 1 | — | 0090-elements-2.js |
| exprChanged | 3213 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3234 | 1 | — | 0090-elements-2.js |
| updateMathView | 3238 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3268 | 8 | — | 0090-elements-2.js |
| mathMarks | 3279 | 9 | — | 0090-elements-2.js |
| naturalSource | 3291 | 8 | — | 0090-elements-2.js |
| revealAt | 3299 | 10 | — | 0090-elements-2.js |
| revealIn | 3310 | 5 | — | 0090-elements-2.js |
| inputNotes | 3350 | 82 | — | 0090-elements-2.js |
| withNotes | 3433 | 10 | — | 0090-elements-2.js |
| previewFor | 3445 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3472 | 9 | — | 0090-elements-2.js |
| previewRefs | 3484 | 9 | — | 0090-elements-2.js |
| runPreview | 3493 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3529 | 16 | — | 0090-elements-2.js |
| shownText | 3546 | 6 | — | 0090-elements-2.js |
| displayResult | 3552 | 6 | — | 0090-elements-2.js |
| copyResultText | 3560 | 5 | — | 0090-elements-2.js |
| latexOf | 3568 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3602 | 20 | — | 0090-elements-2.js |
| ungroupText | 3624 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3630 | 4 | — | 0090-elements-2.js |
| resultText | 3634 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3645 | 40 | — | 0090-elements-2.js |
| supText | 3698 | 1 | — | 0090-elements-2.js |
| topApprox | 3700 | 13 | — | 0090-elements-2.js |
| resultLines | 3714 | 7 | — | 0090-elements-2.js |
| hasUnits | 3722 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3728 | 7 | — | 0090-elements-2.js |
| numberNodes | 3738 | 41 | — | 0090-elements-2.js |
| plainInto | 3780 | 14 | — | 0090-elements-2.js |
| groupText | 3800 | 14 | — | 0090-elements-2.js |
| mathWords | 3818 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3882 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3913 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3950 | 7 | — | 0090-elements-2.js |
| showResult | 3957 | 20 | — | 0090-elements-2.js |
| showReply | 3977 | 1 | — | 0090-elements-2.js |
| fitLines | 3980 | 27 | — | 0090-elements-2.js |
| isMathWord | 4010 | 1 | — | 0090-elements-2.js |
| mathResult | 4013 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4154 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4155 | 6 | — | 0090-elements-2.js |
| endsOpen | 4162 | 1 | — | 0090-elements-2.js |
| localMessage | 4163 | 13 | — | 0090-elements-2.js |
| sayable | 4184 | 1 | — | 0090-elements-2.js |
| POLE | 4185 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4186 | 1 | — | 0090-elements-2.js |
| typedCall | 4188 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4199 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4212 | 1 | — | 0100-giac-1.js |
| casKind | 4213 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4232 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4244 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4254 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4264 | 10 | — | 0100-giac-1.js |
| casHint | 4275 | 13 | — | 0100-giac-1.js |
| casLoad | 4291 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4295 | 9 | — | 0100-giac-1.js |
| casFailText | 4306 | 1 | — | 0100-giac-1.js |
| casPlain | 4313 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4314 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4319 | 6 | — | 0100-giac-1.js |
| casSame | 4327 | 5 | — | 0100-giac-1.js |
| casNum | 4348 | 6 | — | 0100-giac-1.js |
| casClose | 4356 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4361 | 1 | — | 0100-giac-1.js |
| listOf | 4362 | 1 | — | 0100-giac-1.js |
| casCheck | 4363 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4471 | 5 | — | 0100-giac-1.js |
| casDefinite | 4481 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4533 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4565 | 23 | — | 0100-giac-1.js |
| topSplit | 4589 | 9 | — | 0100-giac-1.js |
| casAngled | 4604 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4610 | 12 | — | 0100-giac-1.js |
| casTry | 4622 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4757 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4776 | 65 | — | 0100-giac-1.js |
| topArgs | 4842 | 10 | — | 0100-giac-1.js |
| orderNote | 4856 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4859 | 1 | — | 0100-giac-1.js |
| engineForm | 4860 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4861 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4862 | 44 | — | 0100-giac-1.js |
| exactAgain | 4917 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4928 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4965 | 15 | — | 0100-giac-1.js |
| quantityName | 4980 | 1 | — | 0100-giac-1.js |
| dimText | 4982 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4994 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4999 | 25 | — | 0100-giac-1.js |
| showPreview | 5032 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5044 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5045 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5046 | 36 | — | 0100-giac-1.js |
| inchHint | 5085 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5096 | 1 | — | 0100-giac-1.js |
| symbolNote | 5099 | 20 | — | 0100-giac-1.js |
| inchNote | 5119 | 11 | — | 0100-giac-1.js |
| cutMessage | 5131 | 6 | — | 0100-giac-1.js |
| commit | 5149 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5161 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5426 | 1 | — | 0100-giac-1.js |
| keptStale | 5427 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5429 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5433 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5440 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5484 | 19 | — | 0100-giac-1.js |
| releaseKept | 5505 | 31 | kept | 0100-giac-1.js |
| keptCut | 5542 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5590 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5614 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5624 | 16 | — | 0100-giac-1.js |
| definitionMade | 5640 | 27 | — | 0100-giac-1.js |
| setInput | 5667 | 8 | — | 0100-giac-1.js |
| hasAns | 5681 | 1 | — | 0110-giac-2.js |
| ansResolved | 5682 | 13 | — | 0110-giac-2.js |
| ansAgain | 5700 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5724 | 7 | — | 0110-giac-2.js |
| announce | 5755 | 7 | — | 0110-giac-2.js |
| formBoxes | 5788 | 1 | — | 0110-giac-2.js |
| cfRow | 5790 | 1 | — | 0110-giac-2.js |
| cfCol | 5791 | 1 | — | 0110-giac-2.js |
| cfOp | 5792 | 1 | — | 0110-giac-2.js |
| cfBig | 5793 | 1 | — | 0110-giac-2.js |
| cfT | 5794 | 1 | — | 0110-giac-2.js |
| cfLbl | 5795 | 1 | — | 0110-giac-2.js |
| textWidth | 5895 | 1 | — | 0110-giac-2.js |
| cfTeX | 5897 | 1 | — | 0110-giac-2.js |
| renderTeX | 5898 | 4 | — | 0110-giac-2.js |
| scanBox | 5906 | 11 | — | 0110-giac-2.js |
| boxText | 5918 | 5 | — | 0110-giac-2.js |
| isName | 5923 | 1 | — | 0110-giac-2.js |
| asUnknown | 5926 | 5 | — | 0110-giac-2.js |
| formUnknown | 5934 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5936 | 9 | — | 0110-giac-2.js |
| formVar | 5946 | 5 | — | 0110-giac-2.js |
| formValue | 5951 | 10 | — | 0110-giac-2.js |
| eqNames | 5962 | 4 | — | 0110-giac-2.js |
| countEq | 5966 | 1 | — | 0110-giac-2.js |
| formProblems | 5968 | 36 | — | 0110-giac-2.js |
| formMissing | 6005 | 9 | — | 0110-giac-2.js |
| openForm | 6015 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6138 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6200 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6224 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6274 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6278 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6313 | 7 | — | 0110-giac-2.js |
| showCellPos | 6320 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6325 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6353 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6363 | 1 | — | 0110-giac-2.js |
| buildEquations | 6364 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6398 | 2 | — | 0110-giac-2.js |
| removeEquation | 6400 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6411 | 6 | — | 0110-giac-2.js |
| eqSide | 6418 | 5 | — | 0110-giac-2.js |
| solveExpr | 6423 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6437 | 4 | — | 0110-giac-2.js |
| closeForm | 6441 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6453 | 4 | — | 0110-giac-2.js |
| focusBox | 6460 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6469 | 11 | — | 0110-giac-2.js |
| formEnter | 6483 | 17 | — | 0110-giac-2.js |
| formChanged | 6500 | 67 | — | 0110-giac-2.js |
| revealResult | 6571 | 14 | — | 0110-giac-2.js |
| formInsert | 6586 | 17 | — | 0110-giac-2.js |
| formCalculate | 6603 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6636 | 8 | — | 0110-giac-2.js |
| formRestore | 6644 | 8 | — | 0110-giac-2.js |
| formRemember | 6653 | 19 | — | 0110-giac-2.js |
| keepDraft | 6675 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6680 | 5 | — | 0110-giac-2.js |
| formStep | 6686 | 14 | — | 0110-giac-2.js |
| formClear | 6700 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6711 | 23 | — | 0110-giac-2.js |
| matrixCells | 6735 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6745 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6758 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6775 | 11 | — | 0110-giac-2.js |
| pasteValue | 6788 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6796 | 10 | — | 0110-giac-2.js |
| pastedValues | 6807 | 12 | — | 0110-giac-2.js |
| pasteText | 6821 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6827 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6894 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6903 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6932 | 27 | — | 0110-giac-2.js |
| parseBlock | 6959 | 17 | — | 0110-giac-2.js |
| formPaste | 6976 | 42 | — | 0110-giac-2.js |
| splitTop | 7020 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7031 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7074 | 8 | — | 0110-giac-2.js |
| hasX | 7088 | 1 | — | 0110-giac-2.js |
| r6 | 7089 | 1 | — | 0110-giac-2.js |
| eqVars | 7090 | 4 | — | 0110-giac-2.js |
| formGraphable | 7094 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7114 | 11 | — | 0110-giac-2.js |
| around | 7125 | 1 | — | 0110-giac-2.js |
| pairText | 7126 | 1 | — | 0110-giac-2.js |
| formGraph | 7127 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7211 | 11 | — | 0120-giac-3.js |
| plotSystem | 7223 | 15 | — | 0120-giac-3.js |
| matrixRows | 7249 | 15 | — | 0120-giac-3.js |
| graphRoute | 7264 | 32 | — | 0120-giac-3.js |
| graphOf | 7296 | 23 | — | 0120-giac-3.js |
| graphLabel | 7320 | 2 | — | 0120-giac-3.js |
| plottable | 7327 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7336 | 1 | — | 0120-giac-3.js |
| beforeClose | 7338 | 4 | — | 0120-giac-3.js |
| selectBox | 7344 | 17 | — | 0120-giac-3.js |
| firstPart | 7363 | 5 | — | 0120-giac-3.js |
| referenceParts | 7381 | 1 | — | 0120-giac-3.js |
| referenceText | 7382 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7383 | 1 | — | 0120-giac-3.js |
| lineRefs | 7385 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7386 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7408 | 16 | — | 0120-giac-3.js |
| rowValue | 7454 | 7 | — | 0120-giac-3.js |
| insertText | 7464 | 7 | — | 0120-giac-3.js |
| wrapValue | 7471 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7485 | 7 | — | 0120-giac-3.js |
| roundHowText | 7493 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7499 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7524 | 4 | — | 0120-giac-3.js |
| halfUlp | 7529 | 5 | — | 0120-giac-3.js |
| keptValue | 7541 | 7 | — | 0120-giac-3.js |
| applyUnc | 7550 | 10 | — | 0120-giac-3.js |
| settlePM | 7564 | 1 | — | 0120-giac-3.js |
| settleUnc | 7569 | 21 | — | 0120-giac-3.js |
| pmRight | 7608 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7609 | 1 | — | 0120-giac-3.js |
| lossKind | 7610 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7625 | 1 | — | 0120-giac-3.js |
| lossFound | 7628 | 17 | — | 0120-giac-3.js |
| settleLoss | 7647 | 31 | — | 0120-giac-3.js |
| lossPreview | 7680 | 6 | — | 0120-giac-3.js |
| decParts | 7688 | 6 | — | 0120-giac-3.js |
| sigDigits | 7695 | 1 | — | 0120-giac-3.js |
| roundSig | 7697 | 12 | — | 0120-giac-3.js |
| decAgree | 7710 | 7 | — | 0120-giac-3.js |
| curPrecision | 7718 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7722 | 1 | — | 0120-giac-3.js |
| ansBack | 7738 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7756 | 1 | — | 0120-giac-3.js |
| bigGet | 7762 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7765 | 1 | — | 0120-giac-3.js |
| bigTried | 7766 | 1 | — | 0120-giac-3.js |
| hpGet | 7767 | 1 | — | 0120-giac-3.js |
| selUnc | 7771 | 5 | — | 0120-giac-3.js |
| lineUsable | 7777 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7779 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7783 | 5 | — | 0120-giac-3.js |
| refApprox | 7789 | 12 | — | 0120-giac-3.js |
| refineRefs | 7805 | 31 | — | 0120-giac-3.js |
| askExact | 7842 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7849 | 10 | — | 0120-giac-3.js |
| knowSure | 7861 | 17 | — | 0120-giac-3.js |
| sureRefs | 7879 | 1 | — | 0120-giac-3.js |
| lineAgain | 7885 | 1 | — | 0120-giac-3.js |
| bigExact | 7886 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7928 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7940 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7946 | 4 | — | 0120-giac-3.js |
| insertResult | 7951 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7989 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7998 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8000 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8006 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8007 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8015 | 1 | — | 0120-giac-3.js |
| renderHistory | 8023 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8062 | 4 | — | 0120-giac-3.js |
| drawOlder | 8066 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8081 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8085 | 12 | — | 0120-giac-3.js |
| historyItem | 8098 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8161 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8187 | 16 | — | 0120-giac-3.js |
| oneItems | 8209 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8210 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8211 | 11 | — | 0120-giac-3.js |
| oneLines | 8222 | 14 | — | 0120-giac-3.js |
| edgeFade | 8238 | 6 | — | 0120-giac-3.js |
| fadeSel | 8248 | 1 | — | 0120-giac-3.js |
| fadesIn | 8249 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8262 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8271 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8297 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8348 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8349 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8357 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8391 | 92 | — | 0120-giac-3.js |
| functionOfX | 8486 | 8 | — | 0120-giac-3.js |
| outerParens | 8495 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8514 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8573 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8583 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8593 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8606 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8610 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8622 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8635 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8638 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8658 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8664 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8665 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8672 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8701 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8702 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8706 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8726 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8841 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8888 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9077 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9142 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9174 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9195 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10307 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10319 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10342 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10349 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10366 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10371 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10383 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10394 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10456 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10495 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10624 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10666 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10673 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10674 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10687 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10688 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10689 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10695 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10721 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10729 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10795 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10837 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10846 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10855 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10864 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10874 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10888 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10904 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10909 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10921 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10922 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10924 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10927 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10934 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10946 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10947 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10949 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10958 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10973 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10984 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10985 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11002 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11018 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11033 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11047 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11048 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11050 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11097 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11115 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11123 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11144 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11145 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11156 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11169 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11203 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11217 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11371 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11380 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11398 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11407 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11428 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11434 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11455 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11461 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11471 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11486 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11518 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11523 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11562 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11591 | 17 | — | 0150-a-line-of-the.js |
| panel | 11610 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11655 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11724 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11732 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11753 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11758 | 14 | — | 0160-examples.js |
| runStarter | 11772 | 6 | nextOpts | 0160-examples.js |
| useExample | 11922 | 5 | — | 0160-examples.js |
| openExamples | 11927 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11961 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11996 | 7 | — | 0170-catalogs.js |
| catName | 12040 | 1 | — | 0170-catalogs.js |
| openCatalog | 12159 | 73 | — | 0170-catalogs.js |
| catalogRow | 12232 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12266 | 11 | — | 0170-catalogs.js |
| useItem | 12277 | 5 | — | 0170-catalogs.js |
| unitText | 12319 | 5 | — | 0170-catalogs.js |
| loadSugData | 12324 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12331 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12359 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12375 | 15 | — | 0170-catalogs.js |
| unitsIn | 12392 | 14 | — | 0170-catalogs.js |
| unitNote | 12406 | 1 | — | 0170-catalogs.js |
| conversionChips | 12422 | 13 | — | 0170-catalogs.js |
| nameChips | 12437 | 40 | — | 0170-catalogs.js |
| unitCategory | 12478 | 4 | — | 0170-catalogs.js |
| showSuggest | 12482 | 11 | — | 0170-catalogs.js |
| applySuggest | 12494 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12515 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12557 | 62 | — | 0170-catalogs.js |
| argContext | 12624 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12642 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12678 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12706 | 1 | — | 0180-plot.js |
| topParts | 12708 | 12 | — | 0180-plot.js |
| topEquals | 12721 | 9 | — | 0180-plot.js |
| lineItems | 12733 | 28 | — | 0180-plot.js |
| equal2dKey | 12765 | 1 | — | 0180-plot.js |
| equal2dFor | 12766 | 9 | — | 0180-plot.js |
| plotItems | 12775 | 7 | — | 0180-plot.js |
| itemDefines | 12785 | 1 | — | 0180-plot.js |
| boxKind | 12799 | 1 | — | 0180-plot.js |
| tRange | 12801 | 1 | — | 0180-plot.js |
| sampleCurve | 12803 | 27 | — | 0180-plot.js |
| marchCells | 12832 | 48 | — | 0180-plot.js |
| gridAxis | 12880 | 1 | — | 0180-plot.js |
| computeImplicit | 12882 | 50 | — | 0180-plot.js |
| implicitWindow | 12933 | 8 | — | 0180-plot.js |
| shownExpr | 12944 | 1 | — | 0180-plot.js |
| setItems | 12945 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12986 | 1 | — | 0190-sliders.js |
| sliderLetters | 12988 | 13 | — | 0190-sliders.js |
| withSliders | 13002 | 4 | — | 0190-sliders.js |
| sliderOf | 13009 | 9 | — | 0190-sliders.js |
| sliderSet | 13018 | 5 | — | 0190-sliders.js |
| sliderValues | 13023 | 5 | — | 0190-sliders.js |
| sliderShown | 13028 | 1 | — | 0190-sliders.js |
| sliderBox | 13031 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13157 | 22 | — | 0190-sliders.js |
| sliderGif | 13181 | 39 | — | 0190-sliders.js |
| frameWithBand | 13221 | 12 | — | 0190-sliders.js |
| closedCurve | 13235 | 6 | — | 0190-sliders.js |
| selfCrossings | 13247 | 35 | — | 0190-sliders.js |
| crossesItself | 13282 | 38 | — | 0190-sliders.js |
| overlapShare | 13323 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13359 | 1 | — | 0190-sliders.js |
| curveValue | 13360 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13376 | 23 | — | 0190-sliders.js |
| computeCurves | 13399 | 12 | — | 0190-sliders.js |
| curvesBox | 13412 | 8 | — | 0190-sliders.js |
| drawCurves | 13420 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13440 | 10 | — | 0190-sliders.js |
| openPlot | 13450 | 204 | — | 0190-sliders.js |
| openPlotWith | 13662 | 30 | — | 0190-sliders.js |
| askEngine | 13698 | 4 | — | 0190-sliders.js |
| numValue | 13706 | 5 | — | 0190-sliders.js |
| exactText | 13712 | 4 | — | 0190-sliders.js |
| withoutC | 13719 | 8 | — | 0190-sliders.js |
| applyPending | 13728 | 45 | — | 0190-sliders.js |
| compute | 13773 | 98 | — | 0190-sliders.js |
| autoView | 13871 | 50 | — | 0190-sliders.js |
| ctlRoom | 13922 | 4 | — | 0190-sliders.js |
| withoutRoom | 13927 | 5 | — | 0190-sliders.js |
| gifRoom | 13933 | 5 | — | 0190-sliders.js |
| niceStep | 13938 | 6 | — | 0190-sliders.js |
| engineNum | 13945 | 3 | — | 0190-sliders.js |
| fmt | 13949 | 7 | — | 0190-sliders.js |
| gridValues | 13958 | 8 | — | 0190-sliders.js |
| viewOk | 13967 | 4 | — | 0190-sliders.js |
| draw | 13971 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14082 | 27 | — | 0190-sliders.js |
| shortValue | 14111 | 10 | — | 0190-sliders.js |
| zoom | 14121 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14152 | 134 | — | 0190-sliders.js |
| showPoint | 14286 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14312 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14360 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14361 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14366 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14382 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14386 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14387 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14402 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14431 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14441 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14462 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14514 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14525 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14536 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14547 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14558 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14583 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14598 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14619 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14626 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14633 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14652 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14670 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14672 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14685 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14712 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14714 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14719 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14732 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14740 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14742 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14761 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14784 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14790 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14798 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14817 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14848 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14860 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14873 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14875 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14880 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14886 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14887 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14889 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14890 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14897 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14915 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14942 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15010 | 62 | — | 0230-area.js |
| syncAreaBox | 15073 | 8 | — | 0230-area.js |
| setAreaOpen | 15083 | 11 | — | 0230-area.js |
| revToggled | 15096 | 11 | — | 0230-area.js |
| revFailed | 15115 | 6 | — | 0230-area.js |
| revLit | 15121 | 1 | — | 0230-area.js |
| revTo3d | 15122 | 25 | — | 0230-area.js |
| revHint | 15149 | 13 | — | 0230-area.js |
| revReady | 15164 | 7 | — | 0230-area.js |
| buildShapes | 15175 | 27 | — | 0230-area.js |
| buildShapes2d | 15202 | 1 | — | 0230-area.js |
| drawShape2d | 15205 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15216 | 23 | — | 0230-area.js |
| areaG | 15239 | 1 | — | 0230-area.js |
| areaTyped | 15243 | 1 | — | 0230-area.js |
| areaPairChanged | 15244 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15316 | 16 | — | 0230-area.js |
| findCrossings | 15336 | 34 | — | 0230-area.js |
| crossingsOver | 15373 | 12 | — | 0230-area.js |
| niceNumber | 15387 | 14 | — | 0230-area.js |
| short | 15401 | 1 | — | 0230-area.js |
| numberPart | 15403 | 4 | — | 0230-area.js |
| splitRoots | 15408 | 8 | — | 0230-area.js |
| computeArea | 15419 | 11 | — | 0230-area.js |
| areaKey | 15431 | 4 | — | 0230-area.js |
| showAreaMode | 15435 | 7 | — | 0230-area.js |
| setAreaMode | 15442 | 11 | — | 0230-area.js |
| revealArea | 15454 | 9 | — | 0230-area.js |
| computeAreaOnly | 15464 | 75 | — | 0230-area.js |
| seriesY | 15541 | 11 | — | 0230-area.js |
| drawArea | 15552 | 88 | — | 0230-area.js |
| fmtK | 15641 | 5 | — | 0230-area.js |
| revState | 15647 | 4 | — | 0230-area.js |
| revUndoable | 15651 | 12 | — | 0230-area.js |
| revRestore | 15663 | 7 | — | 0230-area.js |
| revOpen | 15671 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15690 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15691 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15693 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15698 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15710 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15713 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15727 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15761 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15768 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15776 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15796 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15806 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15810 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15865 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15867 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16005 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16032 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16113 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16257 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16289 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16302 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16318 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16319 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16321 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16333 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16346 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16353 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16357 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16368 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16574 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16591 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16757 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16775 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16778 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16802 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16822 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16829 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16854 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16867 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16933 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17047 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17082 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17095 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17125 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17147 | 1 | — | 0260-volume.js |
| shapeTo3d | 17149 | 7 | — | 0260-volume.js |
| buildVolume3d | 17156 | 143 | — | 0260-volume.js |
| volumeAuto | 17301 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17313 | 6 | — | 0260-volume.js |
| drawSphere | 17321 | 25 | — | 0260-volume.js |
| clearVolume | 17347 | 8 | — | 0260-volume.js |
| setVolumeShade | 17357 | 15 | — | 0260-volume.js |
| solidNow | 17380 | 7 | — | 0260-volume.js |
| showSolidValues | 17387 | 17 | — | 0260-volume.js |
| solidRefresh | 17405 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17410 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17417 | 30 | — | 0260-volume.js |
| volumeSetup | 17448 | 10 | — | 0260-volume.js |
| realRegion | 17468 | 10 | — | 0260-volume.js |
| findRealRegion | 17478 | 58 | — | 0260-volume.js |
| signChanges | 17537 | 9 | — | 0260-volume.js |
| polar | 17546 | 1 | — | 0260-volume.js |
| regionExpr | 17549 | 6 | — | 0260-volume.js |
| regionNumeric | 17557 | 10 | — | 0260-volume.js |
| regionDigits | 17568 | 1 | — | 0260-volume.js |
| regionExact | 17574 | 1 | — | 0260-volume.js |
| regionIntegral | 17577 | 9 | — | 0260-volume.js |
| aboutValue | 17587 | 1 | — | 0260-volume.js |
| computeVolume | 17590 | 32 | — | 0260-volume.js |
| encOffer | 17625 | 9 | — | 0260-volume.js |
| computeSurface | 17636 | 64 | — | 0260-volume.js |
| encD | 17723 | 1 | — | 0260-volume.js |
| encGrid | 17725 | 5 | — | 0260-volume.js |
| encParts | 17731 | 22 | — | 0260-volume.js |
| encEdge | 17755 | 14 | — | 0260-volume.js |
| nearSimples | 17770 | 12 | — | 0260-volume.js |
| nearSimple | 17782 | 1 | — | 0260-volume.js |
| shiftSq | 17784 | 1 | — | 0260-volume.js |
| encValues | 17786 | 1 | — | 0260-volume.js |
| encRound | 17788 | 39 | — | 0260-volume.js |
| encRect | 17829 | 33 | — | 0260-volume.js |
| encSum | 17864 | 28 | — | 0260-volume.js |
| encNumeric | 17894 | 6 | — | 0260-volume.js |
| encText | 17901 | 12 | — | 0260-volume.js |
| encExpr | 17915 | 13 | — | 0260-volume.js |
| encIntegral | 17930 | 20 | — | 0260-volume.js |
| encRegion | 17953 | 34 | — | 0260-volume.js |
| computeEnclosed | 17988 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18078 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18079 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18092 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18104 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18125 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18127 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18226 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18298 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18315 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18315 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18317 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18324 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18339 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18347 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18353 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18387 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18397 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18409 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18493 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18499 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18508 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18581 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18583 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18592 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18617 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18648 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18714 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18734 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18747 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18758 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18759 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18765 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18815 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18816 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18822 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18846 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18855 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18886 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18893 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18896 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18903 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18921 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18925 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18949 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18956 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18961 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18962 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19146 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19159 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19209 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19217 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19233 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19267 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19285 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19286 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19293 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19299 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19311 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19316 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19331 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19350 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19371 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19421 | 10 | — | 0290-3d-plot-1.js |
| labText | 19432 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19435 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19436 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19447 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19462 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19467 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19486 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19501 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19530 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19532 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19534 | 1 | — | 0290-3d-plot-1.js |
| digits | 19536 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19546 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19550 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19557 | 29 | — | 0290-3d-plot-1.js |
| digText | 19587 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19596 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19598 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19600 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19604 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19616 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19696 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19705 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19721 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19728 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19901 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19928 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19957 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19978 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19990 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20003 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20016 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20076 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20079 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20108 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20186 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20217 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20259 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20305 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20312 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20318 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20327 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20332 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20338 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20339 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20340 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20344 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20345 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20346 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20354 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20406 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20430 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20487 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20517 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20548 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20572 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20579 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20634 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20641 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20852 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20871 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20914 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20917 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20918 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20920 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20924 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20930 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21045 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21094 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21114 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21249 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21262 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21319 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21440 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21605 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21648 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21848 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21869 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21871 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21882 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21901 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21932 | 1 | — | 0310-3d-plot-3.js |
| pp | 21934 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21937 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21944 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21954 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21961 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21999 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22039 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22047 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22054 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22084 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22086 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22093 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22110 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22124 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22199 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22314 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22384 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22413 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22466 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22491 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22550 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22562 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22814 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22818 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23601 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23614 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23635 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23666 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23886 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23887 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23889 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23898 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23899 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23901 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23904 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23905 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23911 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23922 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23923 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23936 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23969 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23983 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24003 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24026 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24050 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24071 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24086 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24106 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24132 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24142 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24165 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24178 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24204 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24734 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24740 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24742 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24761 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24819 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24823 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24829 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24837 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24849 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25052 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25055 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25058 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25059 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25060 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25086 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25093 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25105 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25114 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25134 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25157 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25163 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25167 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25186 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25224 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25268 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25302 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25304 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25305 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25311 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25313 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25325 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25338 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25350 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25361 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25380 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25393 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25415 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25422 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25434 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25439 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25484 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25512 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25527 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25564 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25632 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25845 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25870 | 14 | — | 0380-user-definitions.js |
| noteNames | 25885 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25901 | 26 | — | 0380-user-definitions.js |
| renameDef | 25931 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25940 | 1 | — | 0380-user-definitions.js |
| openDefs | 25941 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26088 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26096 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26115 | 9 | — | 0390-exchange-rates.js |
| openRates | 26124 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26158 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26168 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26169 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26178 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26189 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26199 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26243 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26264 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26276 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26289 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26302 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26303 | 28 | — | 0400-history-search-selection.js |
| selKey | 26336 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26337 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26361 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26386 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26394 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26422 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26430 | 12 | — | 0400-history-search-selection.js |
| selMore | 26442 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26515 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26520 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26532 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26533 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26549 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26558 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26583 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26608 | 12 | — | 0410-memory-keys.js |
| showMemory | 26620 | 6 | — | 0410-memory-keys.js |
| memOp | 26632 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26649 | 3 | — | 0410-memory-keys.js |
| memAdd | 26652 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26702 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26719 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26729 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26735 | 5 | — | 0420-what-is-new.js |
| closeNews | 26742 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26743 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26788 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26811 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26812 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26815 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26826 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26828 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26857 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26867 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26872 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26881 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26931 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26933 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26949 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26958 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26967 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26985 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27007 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27025 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27034 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27051 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27054 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27060 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27069 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27079 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27090 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27114 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27135 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27136 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27150 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27156 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27162 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27177 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27281 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27288 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27316 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27322 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27331 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27338 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27347 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27352 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27357 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27358 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27359 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27368 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27373 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27384 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27391 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27415 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27418 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27435 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27466 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27473 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27476 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27479 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27483 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27494 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27513 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27732 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27750 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27752 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27760 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27763 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27772 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27779 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27786 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27814 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27815 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27819 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27831 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27845 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27907 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27940 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28029 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28042 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28075 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28138 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28140 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28176 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28204 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28209 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28222 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28236 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28297 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28307 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28317 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28420 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28495 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28545 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28618 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28658 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28663 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28669 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28727 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28736 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28756 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28758 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28760 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28763 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28764 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28810 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28825 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28829 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28835 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28841 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28887 | 1 | — | 0450-conversion.js |
| fuelFrom | 28888 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28891 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28910 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28912 | 5 | — | 0460-statistics-1.js |
| statNum | 28918 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28933 | 5 | — | 0460-statistics-1.js |
| statVal | 28942 | 4 | — | 0460-statistics-1.js |
| statPlain | 28954 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28965 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28977 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28989 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29002 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29009 | 4 | — | 0460-statistics-1.js |
| statMedian | 29019 | 1 | — | 0460-statistics-1.js |
| statSum | 29023 | 5 | — | 0460-statistics-1.js |
| statOne | 29029 | 17 | — | 0460-statistics-1.js |
| allSame | 29049 | 1 | — | 0460-statistics-1.js |
| statLine | 29052 | 17 | — | 0460-statistics-1.js |
| statR2 | 29071 | 10 | — | 0460-statistics-1.js |
| statModels | 29082 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29201 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29211 | 14 | — | 0460-statistics-1.js |
| slipKey | 29253 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29255 | 155 | — | 0460-statistics-1.js |
| importDecode | 29425 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29442 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29463 | 7 | — | 0460-statistics-1.js |
| importParse | 29471 | 33 | — | 0460-statistics-1.js |
| importFailText | 29504 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29515 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29530 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29605 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29629 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29635 | 2 | — | 0460-statistics-1.js |
| noteWord | 29639 | 1 | — | 0460-statistics-1.js |
| noteUses | 29641 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29655 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30331 | 9 | — | 0460-statistics-1.js |
| DISTS | 30341 | 7 | — | 0460-statistics-1.js |
| distCheck | 30350 | 7 | — | 0460-statistics-1.js |
| distPdf | 30358 | 14 | — | 0460-statistics-1.js |
| distMoments | 30393 | 7 | — | 0470-statistics-2.js |
| distRange | 30400 | 8 | — | 0470-statistics-2.js |
| distExpr | 30414 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30431 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30474 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30502 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30518 | 8 | — | 0470-statistics-2.js |
| tickNum | 30526 | 1 | — | 0470-statistics-2.js |
| binStep | 30530 | 10 | — | 0470-statistics-2.js |
| statPoly | 30541 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30562 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30564 | 1 | — | 0470-statistics-2.js |
| statsNow | 30570 | 1 | — | 0470-statistics-2.js |
| statsWith | 30577 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30589 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30612 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30626 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31364 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31749 | 1 | — | 0480-tools-1.js |
| toolMatches | 31750 | 6 | — | 0480-tools-1.js |
| toolTexts | 31761 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31774 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31783 | 4 | — | 0480-tools-1.js |
| toolMoment | 31792 | 1 | — | 0480-tools-1.js |
| toolCopy | 31793 | 1 | — | 0480-tools-1.js |
| toolKeep | 31794 | 1 | — | 0480-tools-1.js |
| toolMemo | 31796 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31797 | 1 | — | 0480-tools-1.js |
| itApi | 31798 | 8 | — | 0480-tools-1.js |
| loadCAD | 31807 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31813 | 4 | — | 0480-tools-1.js |
| cadApi | 31817 | 12 | — | 0480-tools-1.js |
| openCAD | 31829 | 4 | — | 0480-tools-1.js |
| pickCad | 31835 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31860 | 8 | — | 0480-tools-1.js |
| cadArrived | 31868 | 26 | — | 0480-tools-1.js |
| loadAR | 31895 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31898 | 4 | — | 0480-tools-1.js |
| arApi | 31904 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31911 | 3 | — | 0480-tools-1.js |
| loadTech | 31917 | 4 | — | 0480-tools-1.js |
| jsonOf | 31921 | 1 | — | 0480-tools-1.js |
| techApi | 31922 | 23 | — | 0480-tools-1.js |
| openTech | 31945 | 3 | — | 0480-tools-1.js |
| addToolLine | 31950 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31964 | 1 | — | 0480-tools-1.js |
| itKindOf | 31969 | 15 | — | 0480-tools-1.js |
| itWork | 31984 | 4 | — | 0480-tools-1.js |
| itPreview | 31989 | 8 | — | 0480-tools-1.js |
| itCommit | 31998 | 8 | — | 0480-tools-1.js |
| updateItBand | 32009 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32025 | 3 | — | 0480-tools-1.js |
| useTool | 32028 | 11 | — | 0480-tools-1.js |
| toolRow | 32039 | 5 | — | 0480-tools-1.js |
| openTools | 32044 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32110 | 2 | — | 0480-tools-1.js |
| PV | 32113 | 23 | — | 0480-tools-1.js |
| PHYS | 32138 | 144 | — | 0480-tools-1.js |
| sigDigits | 32283 | 8 | — | 0480-tools-1.js |
| sigRound | 32293 | 13 | — | 0480-tools-1.js |
| unitShow | 32307 | 1 | — | 0480-tools-1.js |
| supNum | 32308 | 1 | — | 0480-tools-1.js |
| unitDim | 32311 | 8 | — | 0480-tools-1.js |
| physValue | 32321 | 14 | — | 0480-tools-1.js |
| physParse | 32336 | 6 | — | 0480-tools-1.js |
| physSolve | 32343 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32384 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32585 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32586 | 1 | — | 0480-tools-1.js |
| prRng | 32589 | 5 | — | 0480-tools-1.js |
| prGcd | 32594 | 1 | — | 0480-tools-1.js |
| prQ | 32595 | 1 | — | 0480-tools-1.js |
| prQtext | 32596 | 1 | — | 0480-tools-1.js |
| prPoly | 32599 | 9 | — | 0480-tools-1.js |
| prMake | 32609 | 75 | — | 0480-tools-1.js |
| prSteps | 32685 | 1 | — | 0480-tools-1.js |
| prAsk | 32686 | 6 | — | 0480-tools-1.js |
| prAnswer | 32693 | 8 | — | 0480-tools-1.js |
| prParts | 32702 | 7 | — | 0480-tools-1.js |
| prJudge | 32710 | 23 | — | 0480-tools-1.js |
| prHint | 32734 | 11 | — | 0480-tools-1.js |
| prRedo | 32745 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32746 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32747 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32751 | 2 | — | 0480-tools-1.js |
| prIsIT | 32753 | 1 | — | 0480-tools-1.js |
| prSub | 32754 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32755 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32756 | 76 | — | 0480-tools-1.js |
| prAskIT | 32832 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32858 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32870 | 18 | — | 0480-tools-1.js |
| prHintIT | 32889 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32917 | 32 | — | 0480-tools-1.js |
| itGoName | 33065 | 6 | — | 0490-tools-2.js |
| itGo | 33071 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33076 | 23 | — | 0490-tools-2.js |
| openITIndex | 33099 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33113 | 13 | — | 0490-tools-2.js |
| prPrint | 33126 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33136 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33246 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33330 | 1 | — | 0490-tools-2.js |
| cardOf | 33339 | 1 | — | 0490-tools-2.js |
| levelName | 33340 | 1 | — | 0490-tools-2.js |
| openLearn | 33341 | 30 | — | 0490-tools-2.js |
| cardGraph | 33372 | 34 | — | 0490-tools-2.js |
| cardExample | 33410 | 18 | — | 0490-tools-2.js |
| cardSection | 33428 | 1 | — | 0490-tools-2.js |
| symLearned | 33445 | 1 | — | 0490-tools-2.js |
| symDictInto | 33446 | 26 | — | 0490-tools-2.js |
| symExample | 33476 | 7 | — | 0490-tools-2.js |
| symSlider | 33484 | 25 | — | 0490-tools-2.js |
| openSymCard | 33510 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33537 | 33 | — | 0490-tools-2.js |
| openCard | 33571 | 34 | — | 0490-tools-2.js |
| autoArgs | 33606 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33616 | 27 | — | 0490-tools-2.js |
| keyWhere | 33647 | 8 | — | 0490-tools-2.js |
| howShown | 33655 | 1 | — | 0490-tools-2.js |
| howGo | 33656 | 1 | — | 0490-tools-2.js |
| howRow | 33657 | 9 | — | 0490-tools-2.js |
| cardForLine | 33667 | 24 | — | 0490-tools-2.js |
| cardKeys | 33692 | 1 | — | 0490-tools-2.js |
| cardHow | 33697 | 7 | — | 0490-tools-2.js |
| lsE | 33705 | 1 | — | 0490-tools-2.js |
| lsS | 33706 | 1 | — | 0490-tools-2.js |
| lessonFill | 33717 | 10 | — | 0490-tools-2.js |
| prHow | 33728 | 1 | — | 0490-tools-2.js |
| unitSheet | 33731 | 10 | — | 0490-tools-2.js |
| newestLine | 33744 | 1 | — | 0490-tools-2.js |
| openToolId | 33745 | 1 | — | 0490-tools-2.js |
| open3dTry | 33746 | 7 | — | 0490-tools-2.js |
| needLine | 33753 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33754 | 36 | — | 0490-tools-2.js |
| openAppCard | 33790 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33809 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33814 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33822 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33834 | 8 | — | 0500-lists.js |
| openLists | 33842 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33852 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33918 | 2 | — | 0510-result-actions.js |
| copyActs | 33920 | 1 | — | 0510-result-actions.js |
| valueSheet | 33921 | 6 | — | 0510-result-actions.js |
| resultSheet | 33935 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33948 | 7 | — | 0510-result-actions.js |
| keepResult | 33962 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34135 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34340 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34377 | 10 | — | 0520-settings.js |
| fitBar | 34393 | 8 | — | 0520-settings.js |
| fitEntry | 34411 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34427 | 10 | — | 0520-settings.js |
| precisionSheet | 34438 | 14 | — | 0520-settings.js |
| cycle | 34452 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34478 | 5 | — | 0530-about.js |
| shareApp | 34484 | 6 | — | 0530-about.js |
| sendFeedback | 34492 | 9 | — | 0530-about.js |
| openAbout | 34501 | 51 | — | 0530-about.js |
| loadLicenses | 34553 | 10 | — | 0530-about.js |
| openLicenses | 34563 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34593 | 1 | — | 0540-pro.js |
| proPrompt | 34599 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34636 | 5 | — | 0540-pro.js |
| openTerms | 34644 | 1 | — | 0540-pro.js |
| cautionLine | 34650 | 4 | — | 0540-pro.js |
| joinSentences | 34655 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34660 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34672 | 1 | — | 0540-pro.js |
| PRO_LINE | 34674 | 24 | — | 0540-pro.js |
| PRO_INFO | 34699 | 32 | — | 0540-pro.js |
| proFeatures | 34735 | 7 | — | 0540-pro.js |
| proIco | 34765 | 6 | — | 0540-pro.js |
| freeFeatures | 34772 | 6 | — | 0540-pro.js |
| openPro | 34778 | 7 | — | 0540-pro.js |
| proStrip | 34789 | 18 | — | 0540-pro.js |
| fillPro | 34807 | 78 | — | 0540-pro.js |
| buyPro | 34885 | 4 | — | 0540-pro.js |
| restorePro | 34889 | 5 | — | 0540-pro.js |
| proChanged | 34895 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34911 | 30 | — | 0550-export.js |
| plainNumber | 34946 | 4 | — | 0550-export.js |
| clearHistImport | 34958 | 4 | histImport | 0550-export.js |
| importHistory | 34962 | 6 | histImport | 0550-export.js |
| csvContext | 34983 | 6 | — | 0550-export.js |
| readContext | 34989 | 13 | — | 0550-export.js |
| mapSnapshot | 35002 | 1 | — | 0550-export.js |
| fitFormOk | 35007 | 1 | — | 0550-export.js |
| histArith | 35013 | 28 | — | 0550-export.js |
| histValueOk | 35041 | 1 | — | 0550-export.js |
| histDec | 35049 | 1 | — | 0550-export.js |
| histKindCell | 35057 | 1 | — | 0550-export.js |
| histValueCell | 35064 | 1 | — | 0550-export.js |
| histSolFits | 35067 | 9 | — | 0550-export.js |
| histValueFits | 35079 | 21 | — | 0550-export.js |
| histToolFromFile | 35104 | 15 | — | 0550-export.js |
| histKeyExpr | 35120 | 1 | — | 0550-export.js |
| histFromComma | 35122 | 7 | — | 0550-export.js |
| histFromFile | 35133 | 6 | — | 0550-export.js |
| histExprFromFile | 35142 | 4 | — | 0550-export.js |
| histMinute | 35148 | 1 | — | 0550-export.js |
| histFileSame | 35161 | 23 | — | 0550-export.js |
| histAnswerKey | 35187 | 6 | — | 0550-export.js |
| histSameLine | 35196 | 2 | — | 0550-export.js |
| renumberRead | 35202 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35217 | 6 | — | 0550-export.js |
| parseHistoryFile | 35224 | 91 | — | 0550-export.js |
| histCsvKey | 35340 | 1 | — | 0550-export.js |
| readHistoryFile | 35349 | 85 | histPinned | 0550-export.js |
| historyFileText | 35438 | 1 | — | 0550-export.js |
| exportHistory | 35441 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35472 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35477 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35485 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35495 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35501 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35510 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35528 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35558 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35581 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35588 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35623 | 7 | — | 0570-back-pause.js |
| resetKeys | 35634 | 5 | — | 0570-back-pause.js |
| resetSheet | 35639 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35664 | 12 | — | 0570-back-pause.js |
| undoReady | 35678 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35682 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35684 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35687 | 7 | — | 0570-back-pause.js |
| resetAll | 35694 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35724 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35733 | 23 | — | 0570-back-pause.js |
| defsOf | 35756 | 1 | — | 0570-back-pause.js |
| namesGone | 35758 | 10 | — | 0570-back-pause.js |
| putBackLater | 35771 | 7 | — | 0570-back-pause.js |
| lostSheet | 35780 | 10 | — | 0570-back-pause.js |
| resetUndo | 35790 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35851 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35860 | 4 | — | 0570-back-pause.js |
| plainObj | 35864 | 1 | — | 0570-back-pause.js |
| keptInner | 35866 | 1 | — | 0570-back-pause.js |
| nameOk | 35868 | 1 | — | 0570-back-pause.js |
| textOk | 35869 | 1 | — | 0570-back-pause.js |
| defVarOk | 35870 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35871 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35874 | 2 | — | 0570-back-pause.js |
| backupValue | 35877 | 56 | — | 0570-back-pause.js |
| backupCheck | 35936 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35985 | 4 | — | 0570-back-pause.js |
| utf8Size | 36010 | 10 | — | 0570-back-pause.js |
| megabytes | 36020 | 1 | — | 0570-back-pause.js |
| groupedInt | 36021 | 1 | — | 0570-back-pause.js |
| backupOver | 36023 | 35 | — | 0570-back-pause.js |
| backupData | 36059 | 24 | — | 0570-back-pause.js |
| backupExport | 36083 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36120 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36134 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36152 | 13 | — | 0570-back-pause.js |
| backupArrived | 36166 | 7 | — | 0570-back-pause.js |
| backupSheet | 36174 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36204 | 1 | — | 0570-back-pause.js |
| defineEach | 36206 | 12 | — | 0570-back-pause.js |
| backupApply | 36218 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36269 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36270 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36303 | 3 | — | 0580-boot.js |
| activeSkin | 36306 | 1 | — | 0580-boot.js |
| skinFace | 36308 | 6 | — | 0580-boot.js |
| openSettingAt | 36315 | 8 | — | 0580-boot.js |
| openThemes | 36324 | 5 | — | 0580-boot.js |
| closeSkinTip | 36334 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36335 | 21 | skinTip | 0580-boot.js |
| tellBars | 36359 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36369 | 7 | — | 0580-boot.js |
| addKeyHint | 36377 | 4 | — | 0580-boot.js |
| syncKeyHints | 36381 | 6 | — | 0580-boot.js |
| fitKeyHints | 36389 | 13 | — | 0580-boot.js |
| applyTheme | 36403 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36434 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36458 | 20 | — | 0580-boot.js |
| chooseLanguage | 36481 | 5 | — | 0580-boot.js |
| langAutoLabel | 36487 | 5 | — | 0580-boot.js |
| langAutoNote | 36492 | 1 | — | 0580-boot.js |
| setLanguage | 36493 | 25 | — | 0580-boot.js |
| boot | 36542 | 28 | — | 0580-boot.js |
| startupMark | 36575 | 8 | — | 0580-boot.js |
| startEngine | 36583 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
