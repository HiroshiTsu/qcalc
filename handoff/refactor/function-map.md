# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,604、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22790 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30597 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29626 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24175 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22534 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5166 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27484 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25603 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34099 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16340 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13440 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24820 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21620 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32348 | 193 | tools | 0480-tools-1.js |
| openWhole | 8893 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18934 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20613 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31335 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19700 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16563 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21412 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29226 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11210 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25912 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32106 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17128 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16085 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15839 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14137 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21086 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11372 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1633 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2624 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27718 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1507 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10645 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1640 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2130 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2365 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26085 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8027 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2589 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26213 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29499 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1637 | 46 | 2 | keepLine, releaseKept |
| histSel | 1615 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1642 | 7 | 2 | liveCell, liveCellOff |
| page | 1924 | 7 | 2 | setPage, settingsChanged |
| sugData | 12283 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36232 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1615 | 4 | 2 | closeNews, showNews |
| memory | 1617 | 4 | 2 | memAdd, memOp |
| fromBand | 1643 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 529 | 3 | 2 | ansAgain, ansBack |
| committing | 5143 | 3 | 2 | commit, commitWork |
| stopping | 5143 | 3 | 2 | commit, commitWork |
| skinTip | 36297 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1615 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1642 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1713 | 2 | 2 | autoFold, foldKeys |
| refitT | 700 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 781 | 1 | 2 | openSettings, saveSettings |
| livePending | 1641 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5143 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11743 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12283 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34919 | 1 | 2 | clearHistImport, importHistory |
| S | 749 | 79 | 1 | openSettings |
| NF | 820 | 45 | 1 | applyNumFmt |
| commaMode | 820 | 35 | 1 | applyNumFmt |
| engineReady | 3183 | 11 | 1 | startEngine |
| ansNos | 1524 | 8 | 1 | setAnsNos |
| PRO | 1074 | 6 | 1 | proChanged |
| keysFolded | 2174 | 6 | 1 | foldKeys |
| dualKeys | 2130 | 5 | 1 | applyDualKeys |
| histTouching | 1656 | 4 | 1 | histTouchEnd |
| rpnKeys | 2083 | 4 | 1 | buildKeypad |
| digitsSeen | 26928 | 4 | 1 | digitsMark |
| histReveal | 1646 | 3 | 1 | revealHistLine |
| pinch | 1773 | 3 | 1 | bindPinch |
| engineName | 34432 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 539 | 2 | 1 | setAnsFromPage |
| liveRes | 1641 | 2 | 1 | showPreview |
| progEl | 2302 | 2 | 1 | progBand |
| previewTimer | 3183 | 2 | 1 | exprChanged |
| busyTimer | 5143 | 2 | 1 | commitWork |
| flashTimer | 5437 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 700 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 545 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 678 | 1 | — | 0040-settings.js |
| clampText | 679 | 1 | — | 0040-settings.js |
| textFactor | 680 | 1 | — | 0040-settings.js |
| textScale | 681 | 1 | — | 0040-settings.js |
| histScale | 682 | 1 | — | 0040-settings.js |
| wrapMode | 690 | 1 | — | 0040-settings.js |
| wrapChars | 691 | 1 | — | 0040-settings.js |
| applyWrap | 692 | 5 | — | 0040-settings.js |
| applyTextSize | 701 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 717 | 5 | refitT | 0040-settings.js |
| setTextFactor | 724 | 8 | — | 0040-settings.js |
| saveSettings | 782 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 802 | 4 | — | 0050-number-format.js |
| localeFormat | 809 | 11 | — | 0050-number-format.js |
| groupLike | 827 | 14 | — | 0050-number-format.js |
| applyNumFmt | 842 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 872 | 13 | — | 0050-number-format.js |
| isDigit | 885 | 1 | — | 0050-number-format.js |
| ungroupDots | 891 | 4 | — | 0050-number-format.js |
| toInternal | 895 | 10 | — | 0050-number-format.js |
| toDisplay | 906 | 8 | — | 0050-number-format.js |
| mathSource | 930 | 13 | — | 0050-number-format.js |
| commaMath | 944 | 17 | — | 0050-number-format.js |
| decSign | 962 | 1 | — | 0050-number-format.js |
| digitSpaces | 974 | 22 | — | 0050-number-format.js |
| groupedRun | 999 | 11 | — | 0050-number-format.js |
| inverseProblem | 1013 | 7 | — | 0050-number-format.js |
| treeProblem | 1022 | 8 | — | 0050-number-format.js |
| formatProblem | 1030 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1075 | 8 | — | 0060-pro.js |
| proOffered | 1083 | 1 | — | 0060-pro.js |
| hasPro | 1084 | 1 | — | 0060-pro.js |
| proGate | 1155 | 6 | — | 0060-pro.js |
| maxPrecision | 1161 | 1 | — | 0060-pro.js |
| try3dLeft | 1171 | 4 | — | 0060-pro.js |
| can3d | 1175 | 1 | — | 0060-pro.js |
| may3d | 1177 | 1 | — | 0060-pro.js |
| open3dOk | 1179 | 6 | — | 0060-pro.js |
| startTry3d | 1185 | 6 | — | 0060-pro.js |
| endTry3d | 1192 | 7 | — | 0060-pro.js |
| showTry3d | 1199 | 1 | — | 0060-pro.js |
| trycadLeft | 1204 | 1 | — | 0060-pro.js |
| trycadMark | 1208 | 1 | — | 0060-pro.js |
| trycadWasOn | 1209 | 1 | — | 0060-pro.js |
| cadOk | 1210 | 12 | — | 0060-pro.js |
| endTrycad | 1222 | 6 | — | 0060-pro.js |
| left3d | 1230 | 6 | — | 0060-pro.js |
| reviewApi | 1260 | 4 | — | 0060-pro.js |
| reviewRec | 1264 | 1 | — | 0060-pro.js |
| installTime | 1272 | 6 | — | 0060-pro.js |
| reviewWhy | 1279 | 22 | — | 0060-pro.js |
| reviewMoment | 1302 | 6 | — | 0060-pro.js |
| askReview | 1308 | 6 | — | 0060-pro.js |
| reviewNote | 1314 | 1 | — | 0060-pro.js |
| noteUse | 1320 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1325 | 9 | — | 0060-pro.js |
| reviewDone | 1335 | 7 | — | 0060-pro.js |
| decimalsOnly | 1349 | 1 | — | 0060-pro.js |
| optsFor | 1350 | 4 | — | 0060-pro.js |
| addNotes | 1357 | 4 | — | 0060-pro.js |
| exactBeside | 1364 | 4 | — | 0060-pro.js |
| plainerForms | 1368 | 16 | — | 0060-pro.js |
| engineOpts | 1384 | 7 | — | 0060-pro.js |
| timeLimit | 1414 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1432 | 14 | — | 0070-history.js |
| histLineCheck | 1472 | 16 | — | 0070-history.js |
| validAnsNo | 1488 | 1 | — | 0070-history.js |
| histNoOf | 1506 | 1 | — | 0070-history.js |
| numberLines | 1509 | 6 | histNo | 0070-history.js |
| ansSkip | 1523 | 1 | — | 0070-history.js |
| setAnsNos | 1532 | 4 | ansNos | 0070-history.js |
| ansOf | 1538 | 13 | — | 0070-history.js |
| ansFollowHistory | 1553 | 12 | — | 0070-history.js |
| ansNowIndex | 1566 | 6 | — | 0070-history.js |
| toAsk | 1587 | 1 | — | 0070-history.js |
| askUses | 1588 | 16 | — | 0070-history.js |
| saveHistoryNow | 1605 | 1 | — | 0070-history.js |
| trimHistory | 1608 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1667 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1673 | 1 | — | 0080-elements-1.js |
| histUser | 1674 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1675 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1701 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1716 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1727 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1749 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1755 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1774 | 1 | — | 0080-elements-1.js |
| pinchApply | 1777 | 9 | — | 0080-elements-1.js |
| freezeLong | 1790 | 9 | — | 0080-elements-1.js |
| thawLong | 1799 | 1 | — | 0080-elements-1.js |
| bindPinch | 1800 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1910 | 1 | — | 0080-elements-1.js |
| makeKey | 1949 | 44 | — | 0080-elements-1.js |
| bindPress | 1996 | 26 | — | 0080-elements-1.js |
| openVarPop | 2025 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2039 | 1 | — | 0080-elements-1.js |
| symPage | 2043 | 23 | — | 0080-elements-1.js |
| symFields | 2067 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2084 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2132 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2155 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2156 | 12 | — | 0080-elements-1.js |
| foldKeys | 2175 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2191 | 35 | — | 0080-elements-1.js |
| setPage | 2226 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2239 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2252 | 9 | — | 0080-elements-1.js |
| progOn | 2272 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2273 | 4 | — | 0080-elements-1.js |
| progType | 2278 | 7 | — | 0080-elements-1.js |
| progInt | 2286 | 5 | — | 0080-elements-1.js |
| progParts | 2291 | 11 | — | 0080-elements-1.js |
| progBand | 2303 | 10 | progEl | 0080-elements-1.js |
| progSave | 2313 | 1 | — | 0080-elements-1.js |
| rpnClean | 2329 | 9 | — | 0080-elements-1.js |
| rpnItem | 2339 | 8 | — | 0080-elements-1.js |
| rpnLine | 2348 | 1 | — | 0080-elements-1.js |
| rpnFill | 2350 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2357 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2364 | 1 | — | 0080-elements-1.js |
| rpnSave | 2366 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2367 | 1 | — | 0080-elements-1.js |
| rpnKey | 2371 | 7 | — | 0080-elements-1.js |
| rpnArg | 2381 | 14 | — | 0080-elements-1.js |
| rpnWork | 2398 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2408 | 1 | — | 0080-elements-1.js |
| rpnTake | 2409 | 15 | — | 0080-elements-1.js |
| rpnOp | 2424 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2449 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2460 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2471 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2477 | 7 | — | 0080-elements-1.js |
| rpnShown | 2488 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2501 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2532 | 6 | — | 0080-elements-1.js |
| progRefresh | 2539 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2544 | 37 | — | 0080-elements-1.js |
| offerUndo | 2590 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2595 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2613 | 8 | — | 0080-elements-1.js |
| tgt | 2625 | 1 | — | 0080-elements-1.js |
| targetChanged | 2626 | 1 | — | 0080-elements-1.js |
| boxSelected | 2628 | 1 | — | 0080-elements-1.js |
| insert | 2629 | 32 | — | 0080-elements-1.js |
| naturalKey | 2666 | 17 | — | 0080-elements-1.js |
| naturalMove | 2685 | 11 | — | 0080-elements-1.js |
| mlOn | 2703 | 1 | — | 0080-elements-1.js |
| mlSetup | 2714 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2743 | 1 | — | 0080-elements-1.js |
| mlFromField | 2746 | 12 | — | 0080-elements-1.js |
| mlChanged | 2759 | 12 | — | 0080-elements-1.js |
| mlWords | 2772 | 5 | — | 0080-elements-1.js |
| mlTeX | 2782 | 15 | — | 0080-elements-1.js |
| mlInsert | 2798 | 11 | — | 0080-elements-1.js |
| mlAction | 2810 | 9 | — | 0080-elements-1.js |
| action | 2819 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2909 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3027 | 14 | — | 0080-elements-1.js |
| autosize | 3041 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3063 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3070 | 15 | — | 0080-elements-1.js |
| revealX | 3085 | 15 | — | 0080-elements-1.js |
| focusExpr | 3100 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3118 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3150 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3166 | 7 | — | 0090-elements-2.js |
| normalizeField | 3173 | 7 | — | 0090-elements-2.js |
| noteField | 3190 | 9 | — | 0090-elements-2.js |
| stepField | 3199 | 13 | — | 0090-elements-2.js |
| syncTyping | 3214 | 1 | — | 0090-elements-2.js |
| exprChanged | 3215 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3236 | 1 | — | 0090-elements-2.js |
| updateMathView | 3240 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3270 | 8 | — | 0090-elements-2.js |
| mathMarks | 3281 | 9 | — | 0090-elements-2.js |
| naturalSource | 3293 | 8 | — | 0090-elements-2.js |
| revealAt | 3301 | 10 | — | 0090-elements-2.js |
| revealIn | 3312 | 5 | — | 0090-elements-2.js |
| inputNotes | 3352 | 82 | — | 0090-elements-2.js |
| withNotes | 3435 | 10 | — | 0090-elements-2.js |
| previewFor | 3447 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3474 | 9 | — | 0090-elements-2.js |
| previewRefs | 3486 | 9 | — | 0090-elements-2.js |
| runPreview | 3495 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3531 | 16 | — | 0090-elements-2.js |
| shownText | 3548 | 6 | — | 0090-elements-2.js |
| displayResult | 3554 | 6 | — | 0090-elements-2.js |
| copyResultText | 3562 | 5 | — | 0090-elements-2.js |
| latexOf | 3570 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3604 | 20 | — | 0090-elements-2.js |
| ungroupText | 3626 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3632 | 4 | — | 0090-elements-2.js |
| resultText | 3636 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3647 | 40 | — | 0090-elements-2.js |
| supText | 3700 | 1 | — | 0090-elements-2.js |
| topApprox | 3702 | 13 | — | 0090-elements-2.js |
| resultLines | 3716 | 7 | — | 0090-elements-2.js |
| hasUnits | 3724 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3730 | 7 | — | 0090-elements-2.js |
| numberNodes | 3740 | 41 | — | 0090-elements-2.js |
| plainInto | 3782 | 14 | — | 0090-elements-2.js |
| groupText | 3802 | 14 | — | 0090-elements-2.js |
| mathWords | 3820 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3884 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3915 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3952 | 7 | — | 0090-elements-2.js |
| showResult | 3959 | 20 | — | 0090-elements-2.js |
| showReply | 3979 | 1 | — | 0090-elements-2.js |
| fitLines | 3982 | 27 | — | 0090-elements-2.js |
| isMathWord | 4012 | 1 | — | 0090-elements-2.js |
| mathResult | 4015 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4156 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4157 | 6 | — | 0090-elements-2.js |
| endsOpen | 4164 | 1 | — | 0090-elements-2.js |
| localMessage | 4165 | 13 | — | 0090-elements-2.js |
| sayable | 4186 | 1 | — | 0090-elements-2.js |
| POLE | 4187 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4188 | 1 | — | 0090-elements-2.js |
| typedCall | 4190 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4201 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4214 | 1 | — | 0100-giac-1.js |
| casKind | 4215 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4234 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4246 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4256 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4266 | 10 | — | 0100-giac-1.js |
| casHint | 4277 | 13 | — | 0100-giac-1.js |
| casLoad | 4293 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4297 | 9 | — | 0100-giac-1.js |
| casFailText | 4308 | 1 | — | 0100-giac-1.js |
| casPlain | 4315 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4316 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4321 | 6 | — | 0100-giac-1.js |
| casSame | 4329 | 5 | — | 0100-giac-1.js |
| casNum | 4350 | 6 | — | 0100-giac-1.js |
| casClose | 4358 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4363 | 1 | — | 0100-giac-1.js |
| listOf | 4364 | 1 | — | 0100-giac-1.js |
| casCheck | 4365 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4473 | 5 | — | 0100-giac-1.js |
| casDefinite | 4483 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4535 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4567 | 23 | — | 0100-giac-1.js |
| topSplit | 4591 | 9 | — | 0100-giac-1.js |
| casAngled | 4606 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4612 | 12 | — | 0100-giac-1.js |
| casTry | 4624 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4759 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4778 | 65 | — | 0100-giac-1.js |
| topArgs | 4844 | 10 | — | 0100-giac-1.js |
| orderNote | 4858 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4861 | 1 | — | 0100-giac-1.js |
| engineForm | 4862 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4863 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4864 | 47 | — | 0100-giac-1.js |
| exactAgain | 4922 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4933 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4970 | 15 | — | 0100-giac-1.js |
| quantityName | 4985 | 1 | — | 0100-giac-1.js |
| dimText | 4987 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4999 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5004 | 25 | — | 0100-giac-1.js |
| showPreview | 5037 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5049 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5050 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5051 | 36 | — | 0100-giac-1.js |
| inchHint | 5090 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5101 | 1 | — | 0100-giac-1.js |
| symbolNote | 5104 | 20 | — | 0100-giac-1.js |
| inchNote | 5124 | 11 | — | 0100-giac-1.js |
| cutMessage | 5136 | 6 | — | 0100-giac-1.js |
| commit | 5154 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5166 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5431 | 1 | — | 0100-giac-1.js |
| keptStale | 5432 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5434 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5438 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5445 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5489 | 19 | — | 0100-giac-1.js |
| releaseKept | 5510 | 31 | kept | 0100-giac-1.js |
| keptCut | 5547 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5595 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5619 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5629 | 16 | — | 0100-giac-1.js |
| definitionMade | 5645 | 27 | — | 0100-giac-1.js |
| setInput | 5672 | 8 | — | 0100-giac-1.js |
| hasAns | 5686 | 1 | — | 0110-giac-2.js |
| ansResolved | 5687 | 13 | — | 0110-giac-2.js |
| ansAgain | 5705 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5729 | 7 | — | 0110-giac-2.js |
| announce | 5760 | 7 | — | 0110-giac-2.js |
| formBoxes | 5793 | 1 | — | 0110-giac-2.js |
| cfRow | 5795 | 1 | — | 0110-giac-2.js |
| cfCol | 5796 | 1 | — | 0110-giac-2.js |
| cfOp | 5797 | 1 | — | 0110-giac-2.js |
| cfBig | 5798 | 1 | — | 0110-giac-2.js |
| cfT | 5799 | 1 | — | 0110-giac-2.js |
| cfLbl | 5800 | 1 | — | 0110-giac-2.js |
| textWidth | 5900 | 1 | — | 0110-giac-2.js |
| cfTeX | 5902 | 1 | — | 0110-giac-2.js |
| renderTeX | 5903 | 4 | — | 0110-giac-2.js |
| scanBox | 5911 | 11 | — | 0110-giac-2.js |
| boxText | 5923 | 5 | — | 0110-giac-2.js |
| isName | 5928 | 1 | — | 0110-giac-2.js |
| asUnknown | 5931 | 5 | — | 0110-giac-2.js |
| formUnknown | 5939 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5941 | 9 | — | 0110-giac-2.js |
| formVar | 5951 | 5 | — | 0110-giac-2.js |
| formValue | 5956 | 10 | — | 0110-giac-2.js |
| eqNames | 5967 | 4 | — | 0110-giac-2.js |
| countEq | 5971 | 1 | — | 0110-giac-2.js |
| formProblems | 5973 | 36 | — | 0110-giac-2.js |
| formMissing | 6010 | 9 | — | 0110-giac-2.js |
| openForm | 6020 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6143 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6205 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6229 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6279 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6283 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6318 | 7 | — | 0110-giac-2.js |
| showCellPos | 6325 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6330 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6358 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6368 | 1 | — | 0110-giac-2.js |
| buildEquations | 6369 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6403 | 2 | — | 0110-giac-2.js |
| removeEquation | 6405 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6416 | 6 | — | 0110-giac-2.js |
| eqSide | 6423 | 5 | — | 0110-giac-2.js |
| solveExpr | 6428 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6442 | 4 | — | 0110-giac-2.js |
| closeForm | 6446 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6458 | 4 | — | 0110-giac-2.js |
| focusBox | 6465 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6474 | 11 | — | 0110-giac-2.js |
| formEnter | 6488 | 17 | — | 0110-giac-2.js |
| formChanged | 6505 | 67 | — | 0110-giac-2.js |
| revealResult | 6576 | 14 | — | 0110-giac-2.js |
| formInsert | 6591 | 17 | — | 0110-giac-2.js |
| formCalculate | 6608 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6641 | 8 | — | 0110-giac-2.js |
| formRestore | 6649 | 8 | — | 0110-giac-2.js |
| formRemember | 6658 | 19 | — | 0110-giac-2.js |
| keepDraft | 6680 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6685 | 5 | — | 0110-giac-2.js |
| formStep | 6691 | 14 | — | 0110-giac-2.js |
| formClear | 6705 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6716 | 23 | — | 0110-giac-2.js |
| matrixCells | 6740 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6750 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6763 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6780 | 11 | — | 0110-giac-2.js |
| pasteValue | 6793 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6801 | 10 | — | 0110-giac-2.js |
| pastedValues | 6812 | 12 | — | 0110-giac-2.js |
| pasteText | 6826 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6832 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6899 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6908 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6937 | 27 | — | 0110-giac-2.js |
| parseBlock | 6964 | 17 | — | 0110-giac-2.js |
| formPaste | 6981 | 42 | — | 0110-giac-2.js |
| splitTop | 7025 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7036 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7079 | 8 | — | 0110-giac-2.js |
| hasX | 7093 | 1 | — | 0110-giac-2.js |
| r6 | 7094 | 1 | — | 0110-giac-2.js |
| eqVars | 7095 | 4 | — | 0110-giac-2.js |
| formGraphable | 7099 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7119 | 11 | — | 0110-giac-2.js |
| around | 7130 | 1 | — | 0110-giac-2.js |
| pairText | 7131 | 1 | — | 0110-giac-2.js |
| formGraph | 7132 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7216 | 11 | — | 0120-giac-3.js |
| plotSystem | 7228 | 15 | — | 0120-giac-3.js |
| matrixRows | 7254 | 15 | — | 0120-giac-3.js |
| graphRoute | 7269 | 32 | — | 0120-giac-3.js |
| graphOf | 7301 | 23 | — | 0120-giac-3.js |
| graphLabel | 7325 | 2 | — | 0120-giac-3.js |
| plottable | 7332 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7341 | 1 | — | 0120-giac-3.js |
| beforeClose | 7343 | 4 | — | 0120-giac-3.js |
| selectBox | 7349 | 17 | — | 0120-giac-3.js |
| firstPart | 7368 | 5 | — | 0120-giac-3.js |
| referenceParts | 7386 | 1 | — | 0120-giac-3.js |
| referenceText | 7387 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7388 | 1 | — | 0120-giac-3.js |
| lineRefs | 7390 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7391 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7413 | 16 | — | 0120-giac-3.js |
| rowValue | 7459 | 7 | — | 0120-giac-3.js |
| insertText | 7469 | 7 | — | 0120-giac-3.js |
| wrapValue | 7476 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7490 | 7 | — | 0120-giac-3.js |
| roundHowText | 7498 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7504 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7529 | 4 | — | 0120-giac-3.js |
| halfUlp | 7534 | 5 | — | 0120-giac-3.js |
| keptValue | 7546 | 7 | — | 0120-giac-3.js |
| applyUnc | 7555 | 10 | — | 0120-giac-3.js |
| settlePM | 7569 | 1 | — | 0120-giac-3.js |
| settleUnc | 7574 | 21 | — | 0120-giac-3.js |
| pmRight | 7613 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7614 | 1 | — | 0120-giac-3.js |
| lossKind | 7615 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7630 | 1 | — | 0120-giac-3.js |
| lossFound | 7633 | 17 | — | 0120-giac-3.js |
| settleLoss | 7652 | 31 | — | 0120-giac-3.js |
| lossPreview | 7685 | 6 | — | 0120-giac-3.js |
| decParts | 7693 | 6 | — | 0120-giac-3.js |
| sigDigits | 7700 | 1 | — | 0120-giac-3.js |
| roundSig | 7702 | 12 | — | 0120-giac-3.js |
| decAgree | 7715 | 7 | — | 0120-giac-3.js |
| curPrecision | 7723 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7727 | 1 | — | 0120-giac-3.js |
| ansBack | 7743 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7761 | 1 | — | 0120-giac-3.js |
| bigGet | 7767 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7770 | 1 | — | 0120-giac-3.js |
| bigTried | 7771 | 1 | — | 0120-giac-3.js |
| hpGet | 7772 | 1 | — | 0120-giac-3.js |
| selUnc | 7776 | 5 | — | 0120-giac-3.js |
| lineUsable | 7782 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7784 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7788 | 5 | — | 0120-giac-3.js |
| refApprox | 7794 | 12 | — | 0120-giac-3.js |
| refineRefs | 7810 | 31 | — | 0120-giac-3.js |
| askExact | 7847 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7854 | 10 | — | 0120-giac-3.js |
| knowSure | 7866 | 17 | — | 0120-giac-3.js |
| sureRefs | 7884 | 1 | — | 0120-giac-3.js |
| lineAgain | 7890 | 1 | — | 0120-giac-3.js |
| bigExact | 7891 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7933 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7945 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7951 | 4 | — | 0120-giac-3.js |
| insertResult | 7956 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7994 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8003 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8005 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8011 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8012 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8020 | 1 | — | 0120-giac-3.js |
| renderHistory | 8028 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8067 | 4 | — | 0120-giac-3.js |
| drawOlder | 8071 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8086 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8090 | 12 | — | 0120-giac-3.js |
| historyItem | 8103 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8166 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8192 | 16 | — | 0120-giac-3.js |
| oneItems | 8214 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8215 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8216 | 11 | — | 0120-giac-3.js |
| oneLines | 8227 | 14 | — | 0120-giac-3.js |
| edgeFade | 8243 | 6 | — | 0120-giac-3.js |
| fadeSel | 8253 | 1 | — | 0120-giac-3.js |
| fadesIn | 8254 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8267 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8276 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8302 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8353 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8354 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8362 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8396 | 92 | — | 0120-giac-3.js |
| functionOfX | 8491 | 8 | — | 0120-giac-3.js |
| outerParens | 8500 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8519 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8578 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8588 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8598 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8611 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8615 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8627 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8640 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8643 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8663 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8669 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8670 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8677 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8706 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8707 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8711 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8731 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8846 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8893 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9082 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9147 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9179 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9200 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10312 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10324 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10347 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10354 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10371 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10376 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10388 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10399 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10461 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10500 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10629 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10671 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10678 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10679 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10692 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10693 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10694 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10700 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10726 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10734 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10800 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10842 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10851 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10860 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10869 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10879 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10893 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10909 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10914 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10926 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10927 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10929 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10932 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10939 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10951 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10952 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10954 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10963 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10966 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10977 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10978 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10995 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11011 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11026 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11040 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11041 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11043 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11090 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11108 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11116 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11137 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11138 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11149 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11162 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11196 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11210 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11364 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11373 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11391 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11400 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11421 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11427 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11448 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11454 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11464 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11479 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11511 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11516 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11555 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11584 | 17 | — | 0150-a-line-of-the.js |
| panel | 11603 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11648 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11715 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11723 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11744 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11749 | 14 | — | 0160-examples.js |
| runStarter | 11763 | 6 | nextOpts | 0160-examples.js |
| useExample | 11913 | 5 | — | 0160-examples.js |
| openExamples | 11918 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11952 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11987 | 7 | — | 0170-catalogs.js |
| catName | 12031 | 1 | — | 0170-catalogs.js |
| openCatalog | 12150 | 73 | — | 0170-catalogs.js |
| catalogRow | 12223 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12256 | 11 | — | 0170-catalogs.js |
| useItem | 12267 | 5 | — | 0170-catalogs.js |
| unitText | 12309 | 5 | — | 0170-catalogs.js |
| loadSugData | 12314 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12321 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12349 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12365 | 15 | — | 0170-catalogs.js |
| unitsIn | 12382 | 14 | — | 0170-catalogs.js |
| unitNote | 12396 | 1 | — | 0170-catalogs.js |
| conversionChips | 12412 | 13 | — | 0170-catalogs.js |
| nameChips | 12427 | 40 | — | 0170-catalogs.js |
| unitCategory | 12468 | 4 | — | 0170-catalogs.js |
| showSuggest | 12472 | 11 | — | 0170-catalogs.js |
| applySuggest | 12484 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12505 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12547 | 62 | — | 0170-catalogs.js |
| argContext | 12614 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12632 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12668 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12696 | 1 | — | 0180-plot.js |
| topParts | 12698 | 12 | — | 0180-plot.js |
| topEquals | 12711 | 9 | — | 0180-plot.js |
| lineItems | 12723 | 28 | — | 0180-plot.js |
| equal2dKey | 12755 | 1 | — | 0180-plot.js |
| equal2dFor | 12756 | 9 | — | 0180-plot.js |
| plotItems | 12765 | 7 | — | 0180-plot.js |
| itemDefines | 12775 | 1 | — | 0180-plot.js |
| boxKind | 12789 | 1 | — | 0180-plot.js |
| tRange | 12791 | 1 | — | 0180-plot.js |
| sampleCurve | 12793 | 27 | — | 0180-plot.js |
| marchCells | 12822 | 48 | — | 0180-plot.js |
| gridAxis | 12870 | 1 | — | 0180-plot.js |
| computeImplicit | 12872 | 50 | — | 0180-plot.js |
| implicitWindow | 12923 | 8 | — | 0180-plot.js |
| shownExpr | 12934 | 1 | — | 0180-plot.js |
| setItems | 12935 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12976 | 1 | — | 0190-sliders.js |
| sliderLetters | 12978 | 13 | — | 0190-sliders.js |
| withSliders | 12992 | 4 | — | 0190-sliders.js |
| sliderOf | 12999 | 9 | — | 0190-sliders.js |
| sliderSet | 13008 | 5 | — | 0190-sliders.js |
| sliderValues | 13013 | 5 | — | 0190-sliders.js |
| sliderShown | 13018 | 1 | — | 0190-sliders.js |
| sliderBox | 13021 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13147 | 22 | — | 0190-sliders.js |
| sliderGif | 13171 | 39 | — | 0190-sliders.js |
| frameWithBand | 13211 | 12 | — | 0190-sliders.js |
| closedCurve | 13225 | 6 | — | 0190-sliders.js |
| selfCrossings | 13237 | 35 | — | 0190-sliders.js |
| crossesItself | 13272 | 38 | — | 0190-sliders.js |
| overlapShare | 13313 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13349 | 1 | — | 0190-sliders.js |
| curveValue | 13350 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13366 | 23 | — | 0190-sliders.js |
| computeCurves | 13389 | 12 | — | 0190-sliders.js |
| curvesBox | 13402 | 8 | — | 0190-sliders.js |
| drawCurves | 13410 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13430 | 10 | — | 0190-sliders.js |
| openPlot | 13440 | 200 | — | 0190-sliders.js |
| openPlotWith | 13648 | 30 | — | 0190-sliders.js |
| askEngine | 13684 | 4 | — | 0190-sliders.js |
| numValue | 13692 | 4 | — | 0190-sliders.js |
| exactText | 13697 | 4 | — | 0190-sliders.js |
| withoutC | 13704 | 8 | — | 0190-sliders.js |
| applyPending | 13713 | 45 | — | 0190-sliders.js |
| compute | 13758 | 98 | — | 0190-sliders.js |
| autoView | 13856 | 50 | — | 0190-sliders.js |
| ctlRoom | 13907 | 4 | — | 0190-sliders.js |
| withoutRoom | 13912 | 5 | — | 0190-sliders.js |
| gifRoom | 13918 | 5 | — | 0190-sliders.js |
| niceStep | 13923 | 6 | — | 0190-sliders.js |
| engineNum | 13930 | 3 | — | 0190-sliders.js |
| fmt | 13934 | 7 | — | 0190-sliders.js |
| gridValues | 13943 | 8 | — | 0190-sliders.js |
| viewOk | 13952 | 4 | — | 0190-sliders.js |
| draw | 13956 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14067 | 27 | — | 0190-sliders.js |
| shortValue | 14096 | 10 | — | 0190-sliders.js |
| zoom | 14106 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14137 | 134 | — | 0190-sliders.js |
| showPoint | 14271 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14297 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14345 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14346 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14351 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14367 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14371 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14372 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14387 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14416 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14426 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14447 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14503 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14510 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14521 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14532 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14543 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14568 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14583 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14604 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14618 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14637 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14657 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14670 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14699 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14704 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14725 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14727 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14746 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14769 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14775 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14783 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14802 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14833 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14845 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14858 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14860 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14865 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14871 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14872 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14874 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14875 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14882 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14900 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14927 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14995 | 56 | — | 0230-area.js |
| syncAreaBox | 15052 | 8 | — | 0230-area.js |
| setAreaOpen | 15062 | 11 | — | 0230-area.js |
| revToggled | 15075 | 11 | — | 0230-area.js |
| revFailed | 15094 | 6 | — | 0230-area.js |
| revLit | 15100 | 1 | — | 0230-area.js |
| revTo3d | 15101 | 25 | — | 0230-area.js |
| revHint | 15128 | 13 | — | 0230-area.js |
| revReady | 15143 | 7 | — | 0230-area.js |
| buildShapes | 15154 | 27 | — | 0230-area.js |
| buildShapes2d | 15181 | 1 | — | 0230-area.js |
| drawShape2d | 15184 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15195 | 19 | — | 0230-area.js |
| areaG | 15214 | 1 | — | 0230-area.js |
| areaTyped | 15218 | 1 | — | 0230-area.js |
| areaPairChanged | 15219 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15289 | 16 | — | 0230-area.js |
| findCrossings | 15309 | 34 | — | 0230-area.js |
| crossingsOver | 15346 | 12 | — | 0230-area.js |
| niceNumber | 15360 | 14 | — | 0230-area.js |
| short | 15374 | 1 | — | 0230-area.js |
| numberPart | 15376 | 4 | — | 0230-area.js |
| splitRoots | 15381 | 8 | — | 0230-area.js |
| computeArea | 15392 | 10 | — | 0230-area.js |
| areaKey | 15403 | 4 | — | 0230-area.js |
| showAreaMode | 15407 | 7 | — | 0230-area.js |
| setAreaMode | 15414 | 11 | — | 0230-area.js |
| revealArea | 15426 | 9 | — | 0230-area.js |
| computeAreaOnly | 15436 | 75 | — | 0230-area.js |
| seriesY | 15513 | 11 | — | 0230-area.js |
| drawArea | 15524 | 88 | — | 0230-area.js |
| fmtK | 15613 | 5 | — | 0230-area.js |
| revState | 15619 | 4 | — | 0230-area.js |
| revUndoable | 15623 | 12 | — | 0230-area.js |
| revRestore | 15635 | 7 | — | 0230-area.js |
| revOpen | 15643 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15662 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15663 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15665 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15670 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15682 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15685 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15699 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15733 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15740 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15748 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15768 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15778 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15782 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15837 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15839 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15977 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16004 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16085 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16229 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16261 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16274 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16290 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16291 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16293 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16305 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16318 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16325 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16329 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16340 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16546 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16563 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16729 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16747 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16750 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16774 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16794 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16801 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16826 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16839 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16905 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17019 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17054 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17067 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17097 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17119 | 1 | — | 0260-volume.js |
| shapeTo3d | 17121 | 7 | — | 0260-volume.js |
| buildVolume3d | 17128 | 143 | — | 0260-volume.js |
| volumeAuto | 17273 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17285 | 6 | — | 0260-volume.js |
| drawSphere | 17293 | 25 | — | 0260-volume.js |
| clearVolume | 17319 | 8 | — | 0260-volume.js |
| setVolumeShade | 17329 | 15 | — | 0260-volume.js |
| solidNow | 17352 | 7 | — | 0260-volume.js |
| showSolidValues | 17359 | 17 | — | 0260-volume.js |
| solidRefresh | 17377 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17382 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17389 | 30 | — | 0260-volume.js |
| volumeSetup | 17420 | 10 | — | 0260-volume.js |
| realRegion | 17440 | 10 | — | 0260-volume.js |
| findRealRegion | 17450 | 58 | — | 0260-volume.js |
| signChanges | 17509 | 9 | — | 0260-volume.js |
| polar | 17518 | 1 | — | 0260-volume.js |
| regionExpr | 17521 | 6 | — | 0260-volume.js |
| regionNumeric | 17529 | 10 | — | 0260-volume.js |
| regionDigits | 17540 | 1 | — | 0260-volume.js |
| regionExact | 17546 | 1 | — | 0260-volume.js |
| regionIntegral | 17549 | 9 | — | 0260-volume.js |
| aboutValue | 17559 | 1 | — | 0260-volume.js |
| computeVolume | 17562 | 32 | — | 0260-volume.js |
| encOffer | 17597 | 9 | — | 0260-volume.js |
| computeSurface | 17608 | 64 | — | 0260-volume.js |
| encD | 17695 | 1 | — | 0260-volume.js |
| encGrid | 17697 | 5 | — | 0260-volume.js |
| encParts | 17703 | 22 | — | 0260-volume.js |
| encEdge | 17727 | 14 | — | 0260-volume.js |
| nearSimples | 17742 | 12 | — | 0260-volume.js |
| nearSimple | 17754 | 1 | — | 0260-volume.js |
| shiftSq | 17756 | 1 | — | 0260-volume.js |
| encValues | 17758 | 1 | — | 0260-volume.js |
| encRound | 17760 | 39 | — | 0260-volume.js |
| encRect | 17801 | 33 | — | 0260-volume.js |
| encSum | 17836 | 28 | — | 0260-volume.js |
| encNumeric | 17866 | 6 | — | 0260-volume.js |
| encText | 17873 | 12 | — | 0260-volume.js |
| encExpr | 17887 | 13 | — | 0260-volume.js |
| encIntegral | 17902 | 20 | — | 0260-volume.js |
| encRegion | 17925 | 34 | — | 0260-volume.js |
| computeEnclosed | 17960 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18050 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18051 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18064 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18076 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18097 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18099 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18198 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18270 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18287 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18287 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18289 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18296 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18311 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18319 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18325 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18359 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18369 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18381 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18465 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18471 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18480 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18553 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18555 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18564 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18589 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18620 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18686 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18706 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18719 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18730 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18731 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18737 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18787 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18788 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18794 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18818 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18827 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18858 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18865 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18868 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18875 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18893 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18897 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18921 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18928 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18933 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18934 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19118 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19131 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19181 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19189 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19205 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19239 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19257 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19258 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19265 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19271 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19283 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19288 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19303 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19322 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19343 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19393 | 10 | — | 0290-3d-plot-1.js |
| labText | 19404 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19407 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19408 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19419 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19434 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19439 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19458 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19473 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19502 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19504 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19506 | 1 | — | 0290-3d-plot-1.js |
| digits | 19508 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19518 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19522 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19529 | 29 | — | 0290-3d-plot-1.js |
| digText | 19559 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19568 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19570 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19572 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19576 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19588 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19668 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19677 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19693 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19700 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19873 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19900 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19929 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19950 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19962 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19975 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19988 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20048 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20051 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20080 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20158 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20189 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20231 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20277 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20284 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20290 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20299 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20304 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20310 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20311 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20312 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20316 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20317 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20318 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20326 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20378 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20402 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20459 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20489 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20520 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20544 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20551 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20606 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20613 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20824 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20843 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20886 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20889 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20890 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20892 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20896 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20902 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21017 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21066 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21086 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21221 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21234 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21291 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21412 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21577 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21620 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21820 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21841 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21843 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21854 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21873 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21904 | 1 | — | 0310-3d-plot-3.js |
| pp | 21906 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21909 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21916 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21926 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21933 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21971 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22011 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22019 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22026 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22056 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22058 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22065 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22082 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22096 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22171 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22286 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22356 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22385 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22438 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22463 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22522 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22534 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22786 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22790 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23573 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23586 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23607 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23638 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23861 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23870 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23871 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23877 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23883 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23895 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23908 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23941 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23955 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23975 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23998 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24022 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24043 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24058 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24078 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24103 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24113 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24136 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24149 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24175 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24705 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24711 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24713 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24732 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24790 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24794 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24800 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24808 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24820 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25023 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25026 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25029 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25030 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25031 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25057 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25064 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25076 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25085 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25105 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25128 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25134 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25138 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25157 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25195 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25239 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25273 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25275 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25276 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25282 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25284 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25296 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25309 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25321 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25332 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25351 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25364 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25386 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25393 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25405 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25410 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25455 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25483 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25498 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25535 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25603 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25816 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25841 | 14 | — | 0380-user-definitions.js |
| noteNames | 25856 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25872 | 26 | — | 0380-user-definitions.js |
| renameDef | 25902 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25911 | 1 | — | 0380-user-definitions.js |
| openDefs | 25912 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26059 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26067 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26086 | 9 | — | 0390-exchange-rates.js |
| openRates | 26095 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26129 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26139 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26140 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26149 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26160 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26170 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26214 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26235 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26247 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26260 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26273 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26274 | 28 | — | 0400-history-search-selection.js |
| selKey | 26307 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26308 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26332 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26357 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26365 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26393 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26401 | 12 | — | 0400-history-search-selection.js |
| selMore | 26413 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26486 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26491 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26503 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26504 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26520 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26529 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26554 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26579 | 12 | — | 0410-memory-keys.js |
| showMemory | 26591 | 6 | — | 0410-memory-keys.js |
| memOp | 26603 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26620 | 3 | — | 0410-memory-keys.js |
| memAdd | 26623 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26673 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26690 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26700 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26706 | 5 | — | 0420-what-is-new.js |
| closeNews | 26713 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26714 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26759 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26782 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26783 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26786 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26797 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26799 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26828 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26838 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26843 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26852 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26902 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26904 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26920 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26929 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26938 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26956 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26978 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26996 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27005 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27022 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27025 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27031 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27040 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27050 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27061 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27085 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27106 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27107 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27121 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27127 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27133 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27148 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27252 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27259 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27287 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27293 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27302 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27309 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27318 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27323 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27328 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27329 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27330 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27339 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27344 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27355 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27362 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27386 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27389 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27406 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27437 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27444 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27447 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27450 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27454 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27465 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27484 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27703 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27721 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27723 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27731 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27734 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27743 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27750 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27757 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27785 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27786 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27790 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27802 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27816 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27878 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27911 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28000 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28013 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28046 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28109 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28111 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28147 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28180 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28193 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28207 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28268 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28278 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28288 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28391 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28466 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28516 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28589 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28629 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28634 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28640 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28698 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28705 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28707 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28727 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28728 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28729 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28731 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28735 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28781 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28796 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28800 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28806 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28812 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28858 | 1 | — | 0450-conversion.js |
| fuelFrom | 28859 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28862 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28881 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28883 | 5 | — | 0460-statistics-1.js |
| statNum | 28889 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28904 | 5 | — | 0460-statistics-1.js |
| statVal | 28913 | 4 | — | 0460-statistics-1.js |
| statPlain | 28925 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28936 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28948 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28960 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28973 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28980 | 4 | — | 0460-statistics-1.js |
| statMedian | 28990 | 1 | — | 0460-statistics-1.js |
| statSum | 28994 | 5 | — | 0460-statistics-1.js |
| statOne | 29000 | 17 | — | 0460-statistics-1.js |
| allSame | 29020 | 1 | — | 0460-statistics-1.js |
| statLine | 29023 | 17 | — | 0460-statistics-1.js |
| statR2 | 29042 | 10 | — | 0460-statistics-1.js |
| statModels | 29053 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29172 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29182 | 14 | — | 0460-statistics-1.js |
| slipKey | 29224 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29226 | 155 | — | 0460-statistics-1.js |
| importDecode | 29396 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29413 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29434 | 7 | — | 0460-statistics-1.js |
| importParse | 29442 | 33 | — | 0460-statistics-1.js |
| importFailText | 29475 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29486 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29501 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29576 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29600 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29606 | 2 | — | 0460-statistics-1.js |
| noteWord | 29610 | 1 | — | 0460-statistics-1.js |
| noteUses | 29612 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29626 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30302 | 9 | — | 0460-statistics-1.js |
| DISTS | 30312 | 7 | — | 0460-statistics-1.js |
| distCheck | 30321 | 7 | — | 0460-statistics-1.js |
| distPdf | 30329 | 14 | — | 0460-statistics-1.js |
| distMoments | 30364 | 7 | — | 0470-statistics-2.js |
| distRange | 30371 | 8 | — | 0470-statistics-2.js |
| distExpr | 30385 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30402 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30445 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30473 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30489 | 8 | — | 0470-statistics-2.js |
| tickNum | 30497 | 1 | — | 0470-statistics-2.js |
| binStep | 30501 | 10 | — | 0470-statistics-2.js |
| statPoly | 30512 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30533 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30535 | 1 | — | 0470-statistics-2.js |
| statsNow | 30541 | 1 | — | 0470-statistics-2.js |
| statsWith | 30548 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30560 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30583 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30597 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31335 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31717 | 1 | — | 0480-tools-1.js |
| toolMatches | 31718 | 6 | — | 0480-tools-1.js |
| toolTexts | 31729 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31742 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31751 | 4 | — | 0480-tools-1.js |
| toolMoment | 31760 | 1 | — | 0480-tools-1.js |
| toolCopy | 31761 | 1 | — | 0480-tools-1.js |
| toolKeep | 31762 | 1 | — | 0480-tools-1.js |
| toolMemo | 31764 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31765 | 1 | — | 0480-tools-1.js |
| itApi | 31766 | 8 | — | 0480-tools-1.js |
| loadCAD | 31775 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31781 | 4 | — | 0480-tools-1.js |
| cadApi | 31785 | 12 | — | 0480-tools-1.js |
| openCAD | 31797 | 4 | — | 0480-tools-1.js |
| pickCad | 31803 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31828 | 8 | — | 0480-tools-1.js |
| cadArrived | 31836 | 26 | — | 0480-tools-1.js |
| loadAR | 31863 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31866 | 4 | — | 0480-tools-1.js |
| arApi | 31872 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31879 | 3 | — | 0480-tools-1.js |
| loadTech | 31885 | 4 | — | 0480-tools-1.js |
| jsonOf | 31889 | 1 | — | 0480-tools-1.js |
| techApi | 31890 | 23 | — | 0480-tools-1.js |
| openTech | 31913 | 3 | — | 0480-tools-1.js |
| addToolLine | 31918 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31932 | 1 | — | 0480-tools-1.js |
| itKindOf | 31937 | 15 | — | 0480-tools-1.js |
| itWork | 31952 | 4 | — | 0480-tools-1.js |
| itPreview | 31957 | 8 | — | 0480-tools-1.js |
| itCommit | 31966 | 8 | — | 0480-tools-1.js |
| updateItBand | 31977 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31993 | 3 | — | 0480-tools-1.js |
| useTool | 31996 | 11 | — | 0480-tools-1.js |
| toolRow | 32007 | 5 | — | 0480-tools-1.js |
| openTools | 32012 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32078 | 2 | — | 0480-tools-1.js |
| PV | 32081 | 23 | — | 0480-tools-1.js |
| PHYS | 32106 | 144 | — | 0480-tools-1.js |
| sigDigits | 32251 | 8 | — | 0480-tools-1.js |
| sigRound | 32261 | 13 | — | 0480-tools-1.js |
| unitShow | 32275 | 1 | — | 0480-tools-1.js |
| supNum | 32276 | 1 | — | 0480-tools-1.js |
| unitDim | 32279 | 8 | — | 0480-tools-1.js |
| physValue | 32289 | 11 | — | 0480-tools-1.js |
| physParse | 32301 | 6 | — | 0480-tools-1.js |
| physSolve | 32308 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32348 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32549 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32550 | 1 | — | 0480-tools-1.js |
| prRng | 32553 | 5 | — | 0480-tools-1.js |
| prGcd | 32558 | 1 | — | 0480-tools-1.js |
| prQ | 32559 | 1 | — | 0480-tools-1.js |
| prQtext | 32560 | 1 | — | 0480-tools-1.js |
| prPoly | 32563 | 9 | — | 0480-tools-1.js |
| prMake | 32573 | 75 | — | 0480-tools-1.js |
| prSteps | 32649 | 1 | — | 0480-tools-1.js |
| prAsk | 32650 | 6 | — | 0480-tools-1.js |
| prAnswer | 32657 | 8 | — | 0480-tools-1.js |
| prParts | 32666 | 7 | — | 0480-tools-1.js |
| prJudge | 32674 | 23 | — | 0480-tools-1.js |
| prHint | 32698 | 11 | — | 0480-tools-1.js |
| prRedo | 32709 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32710 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32711 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32715 | 2 | — | 0480-tools-1.js |
| prIsIT | 32717 | 1 | — | 0480-tools-1.js |
| prSub | 32718 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32719 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32720 | 76 | — | 0480-tools-1.js |
| prAskIT | 32796 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32822 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32834 | 18 | — | 0480-tools-1.js |
| prHintIT | 32853 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32881 | 32 | — | 0480-tools-1.js |
| itGoName | 33029 | 6 | — | 0490-tools-2.js |
| itGo | 33035 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33040 | 23 | — | 0490-tools-2.js |
| openITIndex | 33063 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33077 | 13 | — | 0490-tools-2.js |
| prPrint | 33090 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33100 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33210 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33294 | 1 | — | 0490-tools-2.js |
| cardOf | 33303 | 1 | — | 0490-tools-2.js |
| levelName | 33304 | 1 | — | 0490-tools-2.js |
| openLearn | 33305 | 30 | — | 0490-tools-2.js |
| cardGraph | 33336 | 34 | — | 0490-tools-2.js |
| cardExample | 33374 | 18 | — | 0490-tools-2.js |
| cardSection | 33392 | 1 | — | 0490-tools-2.js |
| symLearned | 33409 | 1 | — | 0490-tools-2.js |
| symDictInto | 33410 | 26 | — | 0490-tools-2.js |
| symExample | 33440 | 7 | — | 0490-tools-2.js |
| symSlider | 33448 | 25 | — | 0490-tools-2.js |
| openSymCard | 33474 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33501 | 33 | — | 0490-tools-2.js |
| openCard | 33535 | 34 | — | 0490-tools-2.js |
| autoArgs | 33570 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33580 | 27 | — | 0490-tools-2.js |
| keyWhere | 33611 | 8 | — | 0490-tools-2.js |
| howShown | 33619 | 1 | — | 0490-tools-2.js |
| howGo | 33620 | 1 | — | 0490-tools-2.js |
| howRow | 33621 | 9 | — | 0490-tools-2.js |
| cardForLine | 33631 | 24 | — | 0490-tools-2.js |
| cardKeys | 33656 | 1 | — | 0490-tools-2.js |
| cardHow | 33661 | 7 | — | 0490-tools-2.js |
| lsE | 33669 | 1 | — | 0490-tools-2.js |
| lsS | 33670 | 1 | — | 0490-tools-2.js |
| lessonFill | 33681 | 10 | — | 0490-tools-2.js |
| prHow | 33692 | 1 | — | 0490-tools-2.js |
| unitSheet | 33695 | 10 | — | 0490-tools-2.js |
| newestLine | 33708 | 1 | — | 0490-tools-2.js |
| openToolId | 33709 | 1 | — | 0490-tools-2.js |
| open3dTry | 33710 | 7 | — | 0490-tools-2.js |
| needLine | 33717 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33718 | 36 | — | 0490-tools-2.js |
| openAppCard | 33754 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33773 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33778 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33786 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33798 | 8 | — | 0500-lists.js |
| openLists | 33806 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33816 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33882 | 2 | — | 0510-result-actions.js |
| copyActs | 33884 | 1 | — | 0510-result-actions.js |
| valueSheet | 33885 | 6 | — | 0510-result-actions.js |
| resultSheet | 33899 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33912 | 7 | — | 0510-result-actions.js |
| keepResult | 33926 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34099 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34304 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34341 | 10 | — | 0520-settings.js |
| fitBar | 34357 | 8 | — | 0520-settings.js |
| fitEntry | 34375 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34391 | 10 | — | 0520-settings.js |
| precisionSheet | 34402 | 14 | — | 0520-settings.js |
| cycle | 34416 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34442 | 5 | — | 0530-about.js |
| shareApp | 34448 | 6 | — | 0530-about.js |
| sendFeedback | 34456 | 9 | — | 0530-about.js |
| openAbout | 34465 | 51 | — | 0530-about.js |
| loadLicenses | 34517 | 10 | — | 0530-about.js |
| openLicenses | 34527 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34557 | 1 | — | 0540-pro.js |
| proPrompt | 34563 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34600 | 5 | — | 0540-pro.js |
| openTerms | 34608 | 1 | — | 0540-pro.js |
| cautionLine | 34614 | 4 | — | 0540-pro.js |
| joinSentences | 34619 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34624 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34636 | 1 | — | 0540-pro.js |
| PRO_LINE | 34638 | 24 | — | 0540-pro.js |
| PRO_INFO | 34663 | 32 | — | 0540-pro.js |
| proFeatures | 34699 | 7 | — | 0540-pro.js |
| proIco | 34729 | 6 | — | 0540-pro.js |
| freeFeatures | 34736 | 6 | — | 0540-pro.js |
| openPro | 34742 | 7 | — | 0540-pro.js |
| proStrip | 34753 | 18 | — | 0540-pro.js |
| fillPro | 34771 | 78 | — | 0540-pro.js |
| buyPro | 34849 | 4 | — | 0540-pro.js |
| restorePro | 34853 | 5 | — | 0540-pro.js |
| proChanged | 34859 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34875 | 30 | — | 0550-export.js |
| plainNumber | 34910 | 4 | — | 0550-export.js |
| clearHistImport | 34922 | 4 | histImport | 0550-export.js |
| importHistory | 34926 | 6 | histImport | 0550-export.js |
| csvContext | 34947 | 6 | — | 0550-export.js |
| readContext | 34953 | 13 | — | 0550-export.js |
| mapSnapshot | 34966 | 1 | — | 0550-export.js |
| fitFormOk | 34971 | 1 | — | 0550-export.js |
| histArith | 34977 | 28 | — | 0550-export.js |
| histValueOk | 35005 | 1 | — | 0550-export.js |
| histDec | 35013 | 1 | — | 0550-export.js |
| histKindCell | 35021 | 1 | — | 0550-export.js |
| histValueCell | 35028 | 1 | — | 0550-export.js |
| histSolFits | 35031 | 9 | — | 0550-export.js |
| histValueFits | 35043 | 21 | — | 0550-export.js |
| histToolFromFile | 35068 | 15 | — | 0550-export.js |
| histKeyExpr | 35084 | 1 | — | 0550-export.js |
| histFromComma | 35086 | 7 | — | 0550-export.js |
| histFromFile | 35097 | 6 | — | 0550-export.js |
| histExprFromFile | 35106 | 4 | — | 0550-export.js |
| histMinute | 35112 | 1 | — | 0550-export.js |
| histFileSame | 35125 | 23 | — | 0550-export.js |
| histAnswerKey | 35151 | 6 | — | 0550-export.js |
| histSameLine | 35160 | 2 | — | 0550-export.js |
| renumberRead | 35166 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35181 | 6 | — | 0550-export.js |
| parseHistoryFile | 35188 | 91 | — | 0550-export.js |
| histCsvKey | 35304 | 1 | — | 0550-export.js |
| readHistoryFile | 35313 | 85 | histPinned | 0550-export.js |
| historyFileText | 35402 | 1 | — | 0550-export.js |
| exportHistory | 35405 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35436 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35441 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35449 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35459 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35465 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35474 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35492 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35522 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35545 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35552 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35587 | 7 | — | 0570-back-pause.js |
| resetKeys | 35598 | 5 | — | 0570-back-pause.js |
| resetSheet | 35603 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35628 | 12 | — | 0570-back-pause.js |
| undoReady | 35642 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35646 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35648 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35651 | 7 | — | 0570-back-pause.js |
| resetAll | 35658 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35688 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35697 | 23 | — | 0570-back-pause.js |
| defsOf | 35720 | 1 | — | 0570-back-pause.js |
| namesGone | 35722 | 10 | — | 0570-back-pause.js |
| putBackLater | 35735 | 7 | — | 0570-back-pause.js |
| lostSheet | 35744 | 10 | — | 0570-back-pause.js |
| resetUndo | 35754 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35815 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35824 | 4 | — | 0570-back-pause.js |
| plainObj | 35828 | 1 | — | 0570-back-pause.js |
| keptInner | 35830 | 1 | — | 0570-back-pause.js |
| nameOk | 35832 | 1 | — | 0570-back-pause.js |
| textOk | 35833 | 1 | — | 0570-back-pause.js |
| defVarOk | 35834 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35835 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35838 | 2 | — | 0570-back-pause.js |
| backupValue | 35841 | 56 | — | 0570-back-pause.js |
| backupCheck | 35900 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35949 | 4 | — | 0570-back-pause.js |
| utf8Size | 35974 | 10 | — | 0570-back-pause.js |
| megabytes | 35984 | 1 | — | 0570-back-pause.js |
| groupedInt | 35985 | 1 | — | 0570-back-pause.js |
| backupOver | 35987 | 35 | — | 0570-back-pause.js |
| backupData | 36023 | 24 | — | 0570-back-pause.js |
| backupExport | 36047 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36084 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36098 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36116 | 13 | — | 0570-back-pause.js |
| backupArrived | 36130 | 7 | — | 0570-back-pause.js |
| backupSheet | 36138 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36168 | 1 | — | 0570-back-pause.js |
| defineEach | 36170 | 12 | — | 0570-back-pause.js |
| backupApply | 36182 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36233 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36234 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36267 | 3 | — | 0580-boot.js |
| activeSkin | 36270 | 1 | — | 0580-boot.js |
| skinFace | 36272 | 6 | — | 0580-boot.js |
| openSettingAt | 36279 | 8 | — | 0580-boot.js |
| openThemes | 36288 | 5 | — | 0580-boot.js |
| closeSkinTip | 36298 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36299 | 21 | skinTip | 0580-boot.js |
| tellBars | 36323 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36333 | 7 | — | 0580-boot.js |
| addKeyHint | 36341 | 4 | — | 0580-boot.js |
| syncKeyHints | 36345 | 6 | — | 0580-boot.js |
| fitKeyHints | 36353 | 13 | — | 0580-boot.js |
| applyTheme | 36367 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36398 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36422 | 20 | — | 0580-boot.js |
| chooseLanguage | 36445 | 5 | — | 0580-boot.js |
| langAutoLabel | 36451 | 5 | — | 0580-boot.js |
| langAutoNote | 36456 | 1 | — | 0580-boot.js |
| setLanguage | 36457 | 25 | — | 0580-boot.js |
| boot | 36506 | 28 | — | 0580-boot.js |
| startupMark | 36539 | 8 | — | 0580-boot.js |
| startEngine | 36547 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
