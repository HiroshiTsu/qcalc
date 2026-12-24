# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,223、ページの関数の一番上の関数 1,667、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23218 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31122 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30153 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24609 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5221 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22962 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26047 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28021 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34689 | 208 | settings | 0520-settings.js |
| buildConverter | 31878 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13767 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16687 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25261 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22047 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9090 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32933 | 187 | tools | 0480-tools-1.js |
| build3d | 19358 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21040 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20125 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16910 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21839 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11471 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29753 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26400 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32684 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16430 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17473 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4694 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16182 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14462 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11639 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1796 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2794 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28255 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10829 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1803 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2296 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2532 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26572 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8208 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2759 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26700 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30026 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1800 | 51 | 2 | keepLine, releaseKept |
| histSel | 1778 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1805 | 7 | 2 | liveCell, liveCellOff |
| page | 2087 | 7 | 2 | setPage, settingsChanged |
| sugData | 12590 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1780 | 5 | 2 | memAdd, memOp |
| backupTip | 36851 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1778 | 4 | 2 | closeNews, showNews |
| fromBand | 1806 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5185 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5185 | 3 | 2 | commit, commitWork |
| skinTip | 36916 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1778 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1805 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1876 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1804 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5185 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12024 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12590 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35556 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3468 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2340 | 6 | 1 | foldKeys |
| dualKeys | 2296 | 5 | 1 | applyDualKeys |
| histTouching | 1819 | 4 | 1 | histTouchEnd |
| rpnKeys | 2251 | 4 | 1 | buildKeypad |
| digitsSeen | 27459 | 4 | 1 | digitsMark |
| histReveal | 1809 | 3 | 1 | revealHistLine |
| pinch | 1936 | 3 | 1 | bindPinch |
| engineName | 35069 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1804 | 2 | 1 | showPreview |
| progEl | 2468 | 2 | 1 | progBand |
| rpnEl | 2667 | 2 | 1 | rpnPaint |
| previewTimer | 3468 | 2 | 1 | exprChanged |
| busyTimer | 5185 | 2 | 1 | commitWork |
| flashTimer | 5508 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 25 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 17 | — | 0060-pro.js |
| engineOpts | 1515 | 7 | — | 0060-pro.js |
| timeLimit | 1545 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1563 | 14 | — | 0070-history.js |
| histLineCheck | 1605 | 16 | — | 0070-history.js |
| validAnsNo | 1621 | 1 | — | 0070-history.js |
| histNoOf | 1639 | 1 | — | 0070-history.js |
| numberLines | 1642 | 6 | histNo | 0070-history.js |
| ansSkip | 1657 | 1 | — | 0070-history.js |
| setAnsNos | 1666 | 4 | ansNos | 0070-history.js |
| ansOf | 1672 | 13 | — | 0070-history.js |
| ansFollowHistory | 1687 | 9 | — | 0070-history.js |
| ansOfNow | 1697 | 7 | — | 0070-history.js |
| keepAsAns | 1706 | 15 | — | 0070-history.js |
| ansNowIndex | 1722 | 6 | — | 0070-history.js |
| ansNowAt | 1729 | 6 | — | 0070-history.js |
| toAsk | 1750 | 1 | — | 0070-history.js |
| askUses | 1751 | 16 | — | 0070-history.js |
| saveHistoryNow | 1768 | 1 | — | 0070-history.js |
| trimHistory | 1771 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1830 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1836 | 1 | — | 0080-elements-1.js |
| histUser | 1837 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1838 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1864 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1879 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1890 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1912 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1918 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1937 | 1 | — | 0080-elements-1.js |
| pinchApply | 1940 | 9 | — | 0080-elements-1.js |
| freezeLong | 1953 | 9 | — | 0080-elements-1.js |
| thawLong | 1962 | 1 | — | 0080-elements-1.js |
| bindPinch | 1963 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2073 | 1 | — | 0080-elements-1.js |
| makeKey | 2112 | 45 | — | 0080-elements-1.js |
| bindPress | 2160 | 26 | — | 0080-elements-1.js |
| openVarPop | 2189 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2201 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2207 | 1 | — | 0080-elements-1.js |
| symPage | 2211 | 23 | — | 0080-elements-1.js |
| symFields | 2235 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2252 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2298 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2321 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2322 | 12 | — | 0080-elements-1.js |
| foldKeys | 2341 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2357 | 35 | — | 0080-elements-1.js |
| setPage | 2392 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2405 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2418 | 9 | — | 0080-elements-1.js |
| progOn | 2438 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2439 | 4 | — | 0080-elements-1.js |
| progType | 2444 | 7 | — | 0080-elements-1.js |
| progInt | 2452 | 5 | — | 0080-elements-1.js |
| progParts | 2457 | 11 | — | 0080-elements-1.js |
| progBand | 2469 | 10 | progEl | 0080-elements-1.js |
| progSave | 2479 | 1 | — | 0080-elements-1.js |
| rpnClean | 2495 | 10 | — | 0080-elements-1.js |
| rpnItem | 2506 | 8 | — | 0080-elements-1.js |
| rpnLine | 2515 | 1 | — | 0080-elements-1.js |
| rpnFill | 2517 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2524 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2531 | 1 | — | 0080-elements-1.js |
| rpnSave | 2533 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2534 | 1 | — | 0080-elements-1.js |
| rpnKey | 2538 | 7 | — | 0080-elements-1.js |
| rpnArg | 2548 | 14 | — | 0080-elements-1.js |
| rpnWork | 2565 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2575 | 1 | — | 0080-elements-1.js |
| rpnTake | 2576 | 15 | — | 0080-elements-1.js |
| rpnOp | 2591 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2616 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2627 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2638 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2644 | 7 | — | 0080-elements-1.js |
| rpnShown | 2655 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2668 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2697 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2702 | 6 | — | 0080-elements-1.js |
| progRefresh | 2709 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2714 | 37 | — | 0080-elements-1.js |
| offerUndo | 2760 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2765 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2783 | 8 | — | 0080-elements-1.js |
| tgt | 2795 | 1 | — | 0080-elements-1.js |
| targetChanged | 2796 | 1 | — | 0080-elements-1.js |
| boxSelected | 2798 | 1 | — | 0080-elements-1.js |
| insert | 2799 | 32 | — | 0080-elements-1.js |
| naturalKey | 2836 | 17 | — | 0080-elements-1.js |
| naturalMove | 2855 | 11 | — | 0080-elements-1.js |
| mlOn | 2873 | 1 | — | 0080-elements-1.js |
| mlSetup | 2884 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2913 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2915 | 1 | — | 0080-elements-1.js |
| mlFromField | 2918 | 12 | — | 0080-elements-1.js |
| mlChanged | 2931 | 12 | — | 0080-elements-1.js |
| mlWords | 2944 | 5 | — | 0080-elements-1.js |
| mlTeX | 2954 | 15 | — | 0080-elements-1.js |
| mlInsert | 2970 | 11 | — | 0080-elements-1.js |
| mlAction | 2982 | 9 | — | 0080-elements-1.js |
| action | 2991 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3081 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3199 | 14 | — | 0080-elements-1.js |
| autosize | 3213 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3235 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3242 | 15 | — | 0080-elements-1.js |
| revealX | 3257 | 15 | — | 0080-elements-1.js |
| focusExpr | 3272 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3290 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3325 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3326 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3360 | 1 | — | 0086-key-modes.js |
| kmParen | 3362 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3368 | 5 | — | 0086-key-modes.js |
| kmBuild | 3373 | 12 | — | 0086-key-modes.js |
| kmTitle | 3385 | 1 | — | 0086-key-modes.js |
| kmChoose | 3386 | 5 | — | 0086-key-modes.js |
| kmSet | 3391 | 4 | — | 0086-key-modes.js |
| kmSync | 3396 | 22 | — | 0086-key-modes.js |
| kmLeave | 3419 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3423 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3441 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3452 | 6 | — | 0090-elements-2.js |
| normalizeField | 3458 | 7 | — | 0090-elements-2.js |
| noteField | 3475 | 9 | — | 0090-elements-2.js |
| stepField | 3484 | 13 | — | 0090-elements-2.js |
| syncTyping | 3499 | 1 | — | 0090-elements-2.js |
| exprChanged | 3500 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3521 | 1 | — | 0090-elements-2.js |
| asRead | 3522 | 1 | — | 0090-elements-2.js |
| treeProblem | 3524 | 17 | — | 0090-elements-2.js |
| isOpen | 3542 | 1 | — | 0090-elements-2.js |
| updateMathView | 3546 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3576 | 8 | — | 0090-elements-2.js |
| mathMarks | 3587 | 9 | — | 0090-elements-2.js |
| naturalSource | 3600 | 8 | — | 0090-elements-2.js |
| revealAt | 3608 | 10 | — | 0090-elements-2.js |
| revealIn | 3619 | 5 | — | 0090-elements-2.js |
| inputNotes | 3656 | 75 | — | 0090-elements-2.js |
| withNotes | 3733 | 10 | — | 0090-elements-2.js |
| previewFor | 3745 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3770 | 9 | — | 0090-elements-2.js |
| previewRefs | 3782 | 9 | — | 0090-elements-2.js |
| runPreview | 3791 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3828 | 16 | — | 0090-elements-2.js |
| shownText | 3845 | 6 | — | 0090-elements-2.js |
| displayResult | 3851 | 6 | — | 0090-elements-2.js |
| copyResultText | 3859 | 5 | — | 0090-elements-2.js |
| latexOf | 3867 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3901 | 20 | — | 0090-elements-2.js |
| ungroupText | 3923 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3929 | 4 | — | 0090-elements-2.js |
| resultText | 3933 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3944 | 40 | — | 0090-elements-2.js |
| supText | 3997 | 1 | — | 0090-elements-2.js |
| topApprox | 3999 | 13 | — | 0090-elements-2.js |
| resultLines | 4013 | 7 | — | 0090-elements-2.js |
| hasUnits | 4021 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4027 | 7 | — | 0090-elements-2.js |
| numberNodes | 4037 | 41 | — | 0090-elements-2.js |
| plainInto | 4079 | 14 | — | 0090-elements-2.js |
| groupText | 4099 | 14 | — | 0090-elements-2.js |
| mathWords | 4117 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4181 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4212 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4249 | 7 | — | 0090-elements-2.js |
| showResult | 4256 | 20 | — | 0090-elements-2.js |
| showReply | 4276 | 1 | — | 0090-elements-2.js |
| fitLines | 4279 | 33 | — | 0090-elements-2.js |
| isMathWord | 4315 | 1 | — | 0090-elements-2.js |
| mathResult | 4318 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4458 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4459 | 6 | — | 0090-elements-2.js |
| localMessage | 4465 | 13 | — | 0090-elements-2.js |
| sayable | 4486 | 1 | — | 0090-elements-2.js |
| POLE | 4487 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4488 | 1 | — | 0090-elements-2.js |
| typedCall | 4490 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4494 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4505 | 1 | — | 0100-giac-1.js |
| casKind | 4509 | 4 | — | 0100-giac-1.js |
| lateReply | 4513 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4515 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4526 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4527 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4537 | 7 | — | 0100-giac-1.js |
| casHint | 4545 | 13 | — | 0100-giac-1.js |
| casLoad | 4561 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4565 | 9 | — | 0100-giac-1.js |
| casFailText | 4576 | 1 | — | 0100-giac-1.js |
| casPlain | 4583 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4584 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4589 | 6 | — | 0100-giac-1.js |
| casChecks | 4598 | 1 | — | 0100-giac-1.js |
| casSame | 4599 | 1 | — | 0100-giac-1.js |
| casClose | 4599 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4600 | 1 | — | 0100-giac-1.js |
| casCheck | 4600 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4607 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4637 | 21 | — | 0100-giac-1.js |
| casAngled | 4663 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4669 | 12 | — | 0100-giac-1.js |
| casSigned | 4684 | 9 | — | 0100-giac-1.js |
| casTry | 4694 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4840 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4863 | 64 | — | 0100-giac-1.js |
| whyNone | 4928 | 6 | — | 0100-giac-1.js |
| topArgs | 4935 | 10 | — | 0100-giac-1.js |
| orderNote | 4947 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4950 | 1 | — | 0100-giac-1.js |
| engineForm | 4951 | 1 | — | 0100-giac-1.js |
| exactAgain | 4962 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4973 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5011 | 15 | — | 0100-giac-1.js |
| quantityName | 5026 | 1 | — | 0100-giac-1.js |
| dimText | 5028 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5040 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5045 | 25 | — | 0100-giac-1.js |
| showPreview | 5078 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5090 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5091 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5092 | 36 | — | 0100-giac-1.js |
| inchHint | 5131 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5142 | 1 | — | 0100-giac-1.js |
| symbolNote | 5145 | 21 | — | 0100-giac-1.js |
| inchNote | 5166 | 11 | — | 0100-giac-1.js |
| cutMessage | 5178 | 6 | — | 0100-giac-1.js |
| commit | 5202 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5218 | 3 | — | 0100-giac-1.js |
| commitWork | 5221 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5502 | 1 | — | 0100-giac-1.js |
| keptStale | 5503 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5505 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5509 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5519 | 12 | — | 0100-giac-1.js |
| keepLine | 5531 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5572 | 20 | — | 0100-giac-1.js |
| releaseKept | 5594 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5626 | 1 | — | 0100-giac-1.js |
| keptCut | 5633 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5684 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5709 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5719 | 16 | — | 0100-giac-1.js |
| definitionMade | 5735 | 24 | — | 0100-giac-1.js |
| setInput | 5759 | 12 | — | 0100-giac-1.js |
| hasAns | 5777 | 1 | — | 0110-giac-2.js |
| ansResolved | 5778 | 14 | — | 0110-giac-2.js |
| ansAgain | 5797 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5821 | 7 | — | 0110-giac-2.js |
| announce | 5853 | 7 | — | 0110-giac-2.js |
| formBoxes | 5886 | 1 | — | 0110-giac-2.js |
| cfRow | 5888 | 1 | — | 0110-giac-2.js |
| cfCol | 5889 | 1 | — | 0110-giac-2.js |
| cfOp | 5890 | 1 | — | 0110-giac-2.js |
| cfBig | 5891 | 1 | — | 0110-giac-2.js |
| cfT | 5892 | 1 | — | 0110-giac-2.js |
| cfLbl | 5893 | 1 | — | 0110-giac-2.js |
| textWidth | 5993 | 1 | — | 0110-giac-2.js |
| cfTeX | 5995 | 1 | — | 0110-giac-2.js |
| renderTeX | 5996 | 4 | — | 0110-giac-2.js |
| scanBox | 6004 | 11 | — | 0110-giac-2.js |
| boxText | 6016 | 5 | — | 0110-giac-2.js |
| asUnknown | 6024 | 5 | — | 0110-giac-2.js |
| formUnknown | 6032 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6034 | 9 | — | 0110-giac-2.js |
| formVar | 6044 | 5 | — | 0110-giac-2.js |
| formValue | 6049 | 10 | — | 0110-giac-2.js |
| eqNames | 6060 | 4 | — | 0110-giac-2.js |
| countEq | 6064 | 1 | — | 0110-giac-2.js |
| formProblems | 6066 | 36 | — | 0110-giac-2.js |
| formMissing | 6103 | 9 | — | 0110-giac-2.js |
| openForm | 6113 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6236 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6298 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6322 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6372 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6376 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6411 | 7 | — | 0110-giac-2.js |
| showCellPos | 6418 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6423 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6452 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6462 | 1 | — | 0110-giac-2.js |
| buildEquations | 6463 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6497 | 2 | — | 0110-giac-2.js |
| removeEquation | 6499 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6510 | 6 | — | 0110-giac-2.js |
| eqSide | 6517 | 5 | — | 0110-giac-2.js |
| solveExpr | 6522 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6536 | 4 | — | 0110-giac-2.js |
| closeForm | 6540 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6552 | 4 | — | 0110-giac-2.js |
| focusBox | 6559 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6568 | 11 | — | 0110-giac-2.js |
| formEnter | 6582 | 17 | — | 0110-giac-2.js |
| formChanged | 6599 | 68 | — | 0110-giac-2.js |
| revealResult | 6671 | 14 | — | 0110-giac-2.js |
| formInsert | 6686 | 17 | — | 0110-giac-2.js |
| formCalculate | 6703 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6736 | 8 | — | 0110-giac-2.js |
| formRestore | 6744 | 8 | — | 0110-giac-2.js |
| formRemember | 6753 | 19 | — | 0110-giac-2.js |
| keepDraft | 6775 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6780 | 5 | — | 0110-giac-2.js |
| formStep | 6786 | 14 | — | 0110-giac-2.js |
| formClear | 6800 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6811 | 23 | — | 0110-giac-2.js |
| matrixCells | 6835 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6845 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6858 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6875 | 11 | — | 0110-giac-2.js |
| pasteValue | 6888 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6896 | 10 | — | 0110-giac-2.js |
| pastedValues | 6907 | 12 | — | 0110-giac-2.js |
| pasteText | 6921 | 6 | — | 0110-giac-2.js |
| clipApi | 6930 | 1 | — | 0110-giac-2.js |
| clipShow | 6933 | 4 | — | 0110-giac-2.js |
| clipLook | 6937 | 8 | — | 0110-giac-2.js |
| clipPaste | 6945 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6958 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7025 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7034 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7063 | 27 | — | 0110-giac-2.js |
| parseBlock | 7090 | 17 | — | 0110-giac-2.js |
| formPaste | 7107 | 42 | — | 0110-giac-2.js |
| splitTop | 7151 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7162 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7205 | 9 | — | 0110-giac-2.js |
| hasX | 7220 | 1 | — | 0110-giac-2.js |
| r6 | 7221 | 1 | — | 0110-giac-2.js |
| eqVars | 7222 | 4 | — | 0110-giac-2.js |
| formGraphable | 7226 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7246 | 12 | — | 0110-giac-2.js |
| around | 7258 | 1 | — | 0110-giac-2.js |
| pairText | 7259 | 1 | — | 0110-giac-2.js |
| formGraph | 7260 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7344 | 11 | — | 0120-giac-3.js |
| plotSystem | 7356 | 15 | — | 0120-giac-3.js |
| matrixRows | 7382 | 15 | — | 0120-giac-3.js |
| graphRoute | 7397 | 39 | — | 0120-giac-3.js |
| graphOf | 7436 | 23 | — | 0120-giac-3.js |
| graphLabel | 7460 | 2 | — | 0120-giac-3.js |
| plottable | 7467 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7476 | 1 | — | 0120-giac-3.js |
| beforeClose | 7478 | 4 | — | 0120-giac-3.js |
| selectBox | 7484 | 17 | — | 0120-giac-3.js |
| firstPart | 7503 | 1 | — | 0120-giac-3.js |
| referenceParts | 7517 | 1 | — | 0120-giac-3.js |
| referenceText | 7518 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7519 | 1 | — | 0120-giac-3.js |
| lineRefs | 7521 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7522 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7549 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7570 | 22 | — | 0120-giac-3.js |
| putAns | 7596 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7607 | 1 | — | 0120-giac-3.js |
| isOwnName | 7618 | 1 | — | 0120-giac-3.js |
| ansApart | 7619 | 1 | — | 0120-giac-3.js |
| ansFixed | 7620 | 12 | — | 0120-giac-3.js |
| ansNot | 7632 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7646 | 1 | — | 0120-giac-3.js |
| hasConstant | 7677 | 4 | — | 0120-giac-3.js |
| rowValue | 7682 | 9 | — | 0120-giac-3.js |
| insertText | 7694 | 1 | — | 0120-giac-3.js |
| wrapValue | 7695 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7698 | 7 | — | 0120-giac-3.js |
| roundHowText | 7706 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7712 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7718 | 1 | — | 0120-giac-3.js |
| sureZeros | 7723 | 5 | — | 0120-giac-3.js |
| farFrom | 7729 | 8 | — | 0120-giac-3.js |
| halfUlp | 7738 | 1 | — | 0120-giac-3.js |
| keptValue | 7746 | 8 | — | 0120-giac-3.js |
| applyUnc | 7756 | 1 | — | 0120-giac-3.js |
| settlePM | 7761 | 1 | — | 0120-giac-3.js |
| settleUnc | 7766 | 23 | — | 0120-giac-3.js |
| pmRight | 7806 | 1 | — | 0120-giac-3.js |
| lossKind | 7807 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7822 | 1 | — | 0120-giac-3.js |
| lossFound | 7826 | 18 | — | 0120-giac-3.js |
| settleLoss | 7846 | 35 | — | 0120-giac-3.js |
| lossPreview | 7883 | 6 | — | 0120-giac-3.js |
| decParts | 7891 | 1 | — | 0120-giac-3.js |
| sigDigits | 7893 | 1 | — | 0120-giac-3.js |
| roundSig | 7895 | 1 | — | 0120-giac-3.js |
| decAgree | 7897 | 1 | — | 0120-giac-3.js |
| curPrecision | 7899 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7903 | 1 | — | 0120-giac-3.js |
| ansBack | 7919 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7937 | 1 | — | 0120-giac-3.js |
| bigGet | 7943 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7946 | 1 | — | 0120-giac-3.js |
| bigTried | 7947 | 1 | — | 0120-giac-3.js |
| hpGet | 7948 | 1 | — | 0120-giac-3.js |
| selUnc | 7952 | 5 | — | 0120-giac-3.js |
| lineUsable | 7958 | 1 | — | 0120-giac-3.js |
| refApprox | 7960 | 7 | — | 0120-giac-3.js |
| refineRefs | 7971 | 36 | — | 0120-giac-3.js |
| askExact | 8013 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8021 | 10 | — | 0120-giac-3.js |
| knowSure | 8033 | 26 | — | 0120-giac-3.js |
| sureRefs | 8060 | 6 | — | 0120-giac-3.js |
| lineAgain | 8071 | 1 | — | 0120-giac-3.js |
| ungrouped | 8072 | 1 | — | 0120-giac-3.js |
| bigExact | 8073 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8114 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8126 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8132 | 4 | — | 0120-giac-3.js |
| insertResult | 8137 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8175 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8184 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8186 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8192 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8193 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8201 | 1 | — | 0120-giac-3.js |
| renderHistory | 8209 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8248 | 4 | — | 0120-giac-3.js |
| drawOlder | 8252 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8267 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8271 | 12 | — | 0120-giac-3.js |
| historyItem | 8284 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8347 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8373 | 16 | — | 0120-giac-3.js |
| oneItems | 8396 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8397 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8398 | 11 | — | 0120-giac-3.js |
| oneLines | 8409 | 14 | — | 0120-giac-3.js |
| edgeFade | 8425 | 6 | — | 0120-giac-3.js |
| fadeSel | 8435 | 1 | — | 0120-giac-3.js |
| fadesIn | 8436 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8449 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8461 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8491 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8543 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8544 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8552 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8587 | 1 | — | 0120-giac-3.js |
| historyMenu | 8588 | 93 | — | 0120-giac-3.js |
| functionOfX | 8684 | 8 | — | 0120-giac-3.js |
| outerParens | 8693 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8712 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8771 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8781 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8791 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8804 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8808 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8820 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8822 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8835 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8838 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8858 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8864 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8865 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8872 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8902 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8903 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8907 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8925 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9043 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9090 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9281 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9343 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9378 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9399 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10513 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10527 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10530 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10536 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10537 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10554 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10558 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10559 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10571 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10581 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10643 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10683 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10813 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10855 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10862 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10863 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10875 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10876 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10877 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10878 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10884 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10910 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10919 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10985 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11027 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11036 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11045 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11054 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11064 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11078 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11094 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11099 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11111 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11112 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11114 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11117 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11123 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11136 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11137 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11139 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11146 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11164 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11175 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11180 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11194 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11210 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11217 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11225 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11226 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11275 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11277 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11321 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11339 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11347 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11368 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11369 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11382 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11398 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11432 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11446 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11453 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11454 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11466 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11471 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11631 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11641 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11659 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11668 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11689 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11695 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11716 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11722 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11732 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11747 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11779 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11784 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11823 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11853 | 4 | — | 0150-a-line-of-the.js |
| layers | 11857 | 17 | — | 0150-a-line-of-the.js |
| panel | 11876 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11921 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11996 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12004 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12025 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12030 | 14 | — | 0160-examples.js |
| runStarter | 12044 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12054 | 1 | — | 0160-examples.js |
| useExample | 12196 | 5 | — | 0160-examples.js |
| openExamples | 12201 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12235 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12275 | 7 | — | 0170-catalogs.js |
| catName | 12319 | 1 | — | 0170-catalogs.js |
| openCatalog | 12438 | 73 | — | 0170-catalogs.js |
| localName | 12516 | 6 | — | 0170-catalogs.js |
| catalogRow | 12522 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12563 | 11 | — | 0170-catalogs.js |
| useItem | 12574 | 5 | — | 0170-catalogs.js |
| unitText | 12616 | 5 | — | 0170-catalogs.js |
| loadSugData | 12621 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12628 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12656 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12672 | 15 | — | 0170-catalogs.js |
| unitsIn | 12689 | 14 | — | 0170-catalogs.js |
| unitNote | 12703 | 1 | — | 0170-catalogs.js |
| conversionChips | 12738 | 13 | — | 0170-catalogs.js |
| nameChips | 12753 | 40 | — | 0170-catalogs.js |
| unitCategory | 12794 | 4 | — | 0170-catalogs.js |
| showSuggest | 12798 | 11 | — | 0170-catalogs.js |
| applySuggest | 12810 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12831 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12873 | 62 | — | 0170-catalogs.js |
| argContext | 12941 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12959 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12996 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13024 | 1 | — | 0180-plot.js |
| topParts | 13026 | 12 | — | 0180-plot.js |
| topEquals | 13039 | 9 | — | 0180-plot.js |
| polarText | 13049 | 1 | — | 0180-plot.js |
| lineItems | 13051 | 28 | — | 0180-plot.js |
| equal2dKey | 13083 | 1 | — | 0180-plot.js |
| equal2dFor | 13084 | 9 | — | 0180-plot.js |
| plotItems | 13093 | 7 | — | 0180-plot.js |
| itemDefines | 13103 | 1 | — | 0180-plot.js |
| boxKind | 13118 | 1 | — | 0180-plot.js |
| tRange | 13120 | 1 | — | 0180-plot.js |
| sampleCurve | 13122 | 27 | — | 0180-plot.js |
| marchCells | 13151 | 48 | — | 0180-plot.js |
| gridAxis | 13199 | 1 | — | 0180-plot.js |
| computeImplicit | 13201 | 50 | — | 0180-plot.js |
| implicitWindow | 13252 | 8 | — | 0180-plot.js |
| shownExpr | 13263 | 1 | — | 0180-plot.js |
| setItems | 13264 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13304 | 1 | — | 0190-sliders.js |
| sliderLetters | 13306 | 10 | — | 0190-sliders.js |
| withSliders | 13317 | 4 | — | 0190-sliders.js |
| sliderOf | 13324 | 9 | — | 0190-sliders.js |
| sliderSet | 13333 | 5 | — | 0190-sliders.js |
| sliderValues | 13338 | 5 | — | 0190-sliders.js |
| sliderShown | 13343 | 1 | — | 0190-sliders.js |
| sliderBox | 13346 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13474 | 22 | — | 0190-sliders.js |
| sliderGif | 13498 | 39 | — | 0190-sliders.js |
| frameWithBand | 13538 | 12 | — | 0190-sliders.js |
| closedCurve | 13552 | 6 | — | 0190-sliders.js |
| selfCrossings | 13564 | 35 | — | 0190-sliders.js |
| crossesItself | 13599 | 38 | — | 0190-sliders.js |
| overlapShare | 13640 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13676 | 1 | — | 0190-sliders.js |
| curveValue | 13677 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13693 | 23 | — | 0190-sliders.js |
| computeCurves | 13716 | 12 | — | 0190-sliders.js |
| curvesBox | 13729 | 8 | — | 0190-sliders.js |
| drawCurves | 13737 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13757 | 10 | — | 0190-sliders.js |
| openPlot | 13767 | 204 | — | 0190-sliders.js |
| openPlotWith | 13979 | 30 | — | 0190-sliders.js |
| askEngine | 14014 | 4 | — | 0190-sliders.js |
| askNumber | 14023 | 4 | — | 0190-sliders.js |
| askText | 14029 | 1 | — | 0190-sliders.js |
| withoutC | 14033 | 8 | — | 0190-sliders.js |
| applyPending | 14042 | 45 | — | 0190-sliders.js |
| compute | 14087 | 98 | — | 0190-sliders.js |
| autoView | 14185 | 50 | — | 0190-sliders.js |
| ctlRoom | 14236 | 4 | — | 0190-sliders.js |
| withoutRoom | 14241 | 5 | — | 0190-sliders.js |
| gifRoom | 14247 | 5 | — | 0190-sliders.js |
| niceStep | 14252 | 6 | — | 0190-sliders.js |
| fmt | 14259 | 7 | — | 0190-sliders.js |
| gridValues | 14268 | 8 | — | 0190-sliders.js |
| viewOk | 14277 | 4 | — | 0190-sliders.js |
| draw | 14281 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14392 | 27 | — | 0190-sliders.js |
| shortValue | 14421 | 10 | — | 0190-sliders.js |
| zoom | 14431 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14462 | 134 | — | 0190-sliders.js |
| showPoint | 14596 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14622 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14670 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14671 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14676 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14692 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14696 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14697 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14712 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14741 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14751 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14772 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14824 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14828 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14829 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14831 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14835 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14846 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14857 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14867 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14893 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14909 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14930 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14944 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14963 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14983 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14996 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15023 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15025 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15030 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15051 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15053 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15073 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15096 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15102 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15109 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15128 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15159 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15171 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15184 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15186 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15191 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15197 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15198 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15200 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15201 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15208 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15219 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15247 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15315 | 62 | — | 0230-area.js |
| syncAreaBox | 15378 | 8 | — | 0230-area.js |
| setAreaOpen | 15388 | 11 | — | 0230-area.js |
| revToggled | 15401 | 11 | — | 0230-area.js |
| revFailed | 15420 | 6 | — | 0230-area.js |
| revLit | 15426 | 1 | — | 0230-area.js |
| revTo3d | 15427 | 25 | — | 0230-area.js |
| revHint | 15454 | 13 | — | 0230-area.js |
| revReady | 15469 | 7 | — | 0230-area.js |
| buildShapes | 15480 | 27 | — | 0230-area.js |
| buildShapes2d | 15507 | 1 | — | 0230-area.js |
| drawShape2d | 15510 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15522 | 23 | — | 0230-area.js |
| areaG | 15545 | 1 | — | 0230-area.js |
| areaTyped | 15549 | 1 | — | 0230-area.js |
| areaPairChanged | 15550 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15622 | 16 | — | 0230-area.js |
| findCrossings | 15642 | 35 | — | 0230-area.js |
| crossingsOver | 15680 | 12 | — | 0230-area.js |
| niceNumber | 15694 | 14 | — | 0230-area.js |
| short | 15708 | 1 | — | 0230-area.js |
| splitRoots | 15710 | 8 | — | 0230-area.js |
| computeArea | 15721 | 11 | — | 0230-area.js |
| areaNotDrawn | 15733 | 10 | — | 0230-area.js |
| areaKey | 15744 | 4 | — | 0230-area.js |
| showAreaMode | 15748 | 7 | — | 0230-area.js |
| setAreaMode | 15755 | 11 | — | 0230-area.js |
| revealArea | 15767 | 9 | — | 0230-area.js |
| computeAreaOnly | 15777 | 75 | — | 0230-area.js |
| seriesY | 15854 | 11 | — | 0230-area.js |
| drawArea | 15865 | 88 | — | 0230-area.js |
| fmtK | 15954 | 5 | — | 0230-area.js |
| revState | 15960 | 4 | — | 0230-area.js |
| revUndoable | 15964 | 12 | — | 0230-area.js |
| revRestore | 15976 | 7 | — | 0230-area.js |
| revOpen | 15984 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16003 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16004 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16006 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16011 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16023 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16026 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16041 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16075 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16082 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16090 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16111 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16121 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16125 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16180 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16182 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16320 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16347 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16430 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16576 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16608 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16621 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16637 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16638 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16640 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16652 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16665 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16672 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16676 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16687 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16893 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16910 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17075 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17093 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17096 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17120 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17140 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17147 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17172 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17185 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17251 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17364 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17399 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17412 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17442 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17464 | 1 | — | 0260-volume.js |
| shapeTo3d | 17466 | 7 | — | 0260-volume.js |
| buildVolume3d | 17473 | 143 | — | 0260-volume.js |
| volumeAuto | 17618 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17630 | 6 | — | 0260-volume.js |
| drawSphere | 17638 | 26 | — | 0260-volume.js |
| clearVolume | 17665 | 8 | — | 0260-volume.js |
| setVolumeShade | 17675 | 15 | — | 0260-volume.js |
| solidNow | 17698 | 7 | — | 0260-volume.js |
| showSolidValues | 17705 | 17 | — | 0260-volume.js |
| solidRefresh | 17723 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17728 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17735 | 30 | — | 0260-volume.js |
| volumeSetup | 17766 | 10 | — | 0260-volume.js |
| realRegion | 17786 | 10 | — | 0260-volume.js |
| findRealRegion | 17796 | 58 | — | 0260-volume.js |
| signChanges | 17855 | 9 | — | 0260-volume.js |
| polar | 17864 | 1 | — | 0260-volume.js |
| regionExpr | 17867 | 6 | — | 0260-volume.js |
| regionNumeric | 17875 | 10 | — | 0260-volume.js |
| regionDigits | 17886 | 1 | — | 0260-volume.js |
| regionExact | 17892 | 1 | — | 0260-volume.js |
| regionIntegral | 17895 | 9 | — | 0260-volume.js |
| aboutValue | 17905 | 1 | — | 0260-volume.js |
| computeVolume | 17908 | 32 | — | 0260-volume.js |
| encOffer | 17943 | 9 | — | 0260-volume.js |
| computeSurface | 17954 | 64 | — | 0260-volume.js |
| encD | 18041 | 1 | — | 0260-volume.js |
| encGrid | 18043 | 5 | — | 0260-volume.js |
| encParts | 18049 | 22 | — | 0260-volume.js |
| encEdge | 18073 | 14 | — | 0260-volume.js |
| nearSimples | 18088 | 12 | — | 0260-volume.js |
| nearSimple | 18100 | 1 | — | 0260-volume.js |
| shiftSq | 18102 | 1 | — | 0260-volume.js |
| encValues | 18104 | 1 | — | 0260-volume.js |
| encRound | 18106 | 39 | — | 0260-volume.js |
| encRect | 18147 | 33 | — | 0260-volume.js |
| encSum | 18182 | 28 | — | 0260-volume.js |
| encNumeric | 18212 | 6 | — | 0260-volume.js |
| encText | 18219 | 12 | — | 0260-volume.js |
| encExpr | 18233 | 13 | — | 0260-volume.js |
| encIntegral | 18248 | 20 | — | 0260-volume.js |
| encRegion | 18271 | 34 | — | 0260-volume.js |
| computeEnclosed | 18306 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18396 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18397 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18410 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18422 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18443 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18445 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18545 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18618 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18635 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18635 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18637 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18644 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18659 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18667 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18673 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18707 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18717 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18729 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18813 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18819 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18828 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18907 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18909 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18918 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18943 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18974 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19040 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19060 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19073 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19084 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19085 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19091 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19149 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19150 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19150 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19151 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19152 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19153 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19154 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19191 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19205 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19206 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19212 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19236 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19245 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19280 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19287 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19290 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19297 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19315 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19319 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19345 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19352 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19357 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19358 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19543 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19556 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19606 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19614 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19630 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19664 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19682 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19683 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19690 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19696 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19708 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19713 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19728 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19747 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19768 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19818 | 10 | — | 0290-3d-plot-1.js |
| labText | 19829 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19832 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19833 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19844 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19859 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19864 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19883 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19898 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19927 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19929 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19931 | 1 | — | 0290-3d-plot-1.js |
| digits | 19933 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19943 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19947 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19954 | 29 | — | 0290-3d-plot-1.js |
| digText | 19984 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19993 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19995 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19997 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20001 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20013 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20093 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20102 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20118 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20125 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20298 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20325 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20354 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20375 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20387 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20400 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20413 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20471 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20474 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20503 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20581 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20612 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20653 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20698 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20705 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20711 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20720 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20725 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20731 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20732 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20733 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20737 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20738 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20739 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20747 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20799 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20823 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20880 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20910 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20943 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20967 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20974 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21033 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21040 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21251 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21270 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21313 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21316 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21317 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21319 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21323 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21329 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21444 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21493 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21513 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21648 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21661 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21718 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21839 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22004 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22047 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22248 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22269 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22271 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22282 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22301 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22332 | 1 | — | 0310-3d-plot-3.js |
| pp | 22334 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22337 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22344 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22354 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22361 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22399 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22439 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22447 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22454 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22484 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22486 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22493 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22510 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22524 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22599 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22714 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22784 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22813 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22866 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22891 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22950 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22962 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23214 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23218 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24005 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24018 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24039 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24070 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24290 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24291 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24293 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24302 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24303 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24305 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24308 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24309 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24315 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24326 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24327 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24340 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24373 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24387 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24407 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24430 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24454 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24475 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24490 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24510 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24536 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24546 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24570 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24583 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24609 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25146 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25152 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25154 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25173 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25231 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25235 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25241 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25249 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25261 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25467 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25470 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25473 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25474 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25475 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25501 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25508 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25520 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25529 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25549 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25572 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25578 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25582 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25601 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25639 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25683 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25717 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25719 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25720 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25726 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25728 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25740 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25753 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25765 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25776 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25795 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25808 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25830 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25837 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25849 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25854 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25899 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25927 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25942 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25979 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26047 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26267 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26292 | 14 | — | 0380-user-definitions.js |
| noteNames | 26307 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26326 | 8 | — | 0380-user-definitions.js |
| noArgument | 26335 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26336 | 27 | — | 0380-user-definitions.js |
| renameDef | 26367 | 9 | — | 0380-user-definitions.js |
| defsNow | 26377 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26383 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26399 | 1 | — | 0380-user-definitions.js |
| openDefs | 26400 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26546 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26554 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26573 | 9 | — | 0390-exchange-rates.js |
| openRates | 26582 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26616 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26626 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26627 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26636 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26647 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26657 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26701 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26722 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26734 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26747 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26760 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26761 | 28 | — | 0400-history-search-selection.js |
| selKey | 26794 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26795 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26819 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26844 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26852 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26881 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26889 | 12 | — | 0400-history-search-selection.js |
| selMore | 26901 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26974 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26979 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26991 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26992 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27008 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27017 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27042 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27067 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27081 | 7 | — | 0410-memory-keys.js |
| showMemory | 27088 | 10 | — | 0410-memory-keys.js |
| memOp | 27104 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27122 | 3 | — | 0410-memory-keys.js |
| memAdd | 27127 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27193 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27198 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27215 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27225 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27231 | 5 | — | 0420-what-is-new.js |
| closeNews | 27238 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27239 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27290 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27313 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27314 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27317 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27328 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27330 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27359 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27369 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27374 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27383 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27433 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27435 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27451 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27460 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27469 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27487 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27509 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27527 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27536 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27553 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27556 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27562 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27571 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27581 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27592 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27616 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27637 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27638 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27652 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27658 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27664 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27679 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27783 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27790 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27818 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27824 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27833 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27840 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27847 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27849 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27855 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27860 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27865 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27866 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27867 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27876 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27881 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27892 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27899 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27923 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27926 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27943 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27974 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27981 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27984 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27987 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27991 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28002 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28021 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28240 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28258 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28260 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28268 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28271 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28280 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28287 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28294 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28322 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28323 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28327 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28339 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28353 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28415 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28448 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28536 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28549 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28582 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28646 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28648 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28686 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28693 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28696 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28698 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28698 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28700 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28702 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28705 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28709 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28709 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28711 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28712 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28713 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28715 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28717 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28730 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28735 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28739 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28798 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28808 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28818 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28916 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28990 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29039 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29113 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29153 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29159 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29217 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29224 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29226 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29246 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29247 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29248 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29250 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29253 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29254 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29300 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29315 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29319 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29325 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29331 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29377 | 1 | — | 0450-conversion.js |
| fuelFrom | 29378 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29381 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29400 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29402 | 5 | — | 0460-statistics-1.js |
| statNum | 29408 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29423 | 5 | — | 0460-statistics-1.js |
| statVal | 29432 | 4 | — | 0460-statistics-1.js |
| statPlain | 29444 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29455 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29467 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29479 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29492 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29499 | 4 | — | 0460-statistics-1.js |
| statMedian | 29509 | 1 | — | 0460-statistics-1.js |
| statSum | 29513 | 5 | — | 0460-statistics-1.js |
| statOne | 29519 | 17 | — | 0460-statistics-1.js |
| allSame | 29539 | 1 | — | 0460-statistics-1.js |
| statLine | 29542 | 17 | — | 0460-statistics-1.js |
| statR2 | 29561 | 10 | — | 0460-statistics-1.js |
| statModels | 29572 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29689 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29702 | 21 | — | 0460-statistics-1.js |
| slipKey | 29751 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29753 | 155 | — | 0460-statistics-1.js |
| importDecode | 29923 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29940 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29961 | 7 | — | 0460-statistics-1.js |
| importParse | 29969 | 33 | — | 0460-statistics-1.js |
| importFailText | 30002 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30013 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30028 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30103 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30127 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30133 | 2 | — | 0460-statistics-1.js |
| noteWord | 30137 | 1 | — | 0460-statistics-1.js |
| noteUses | 30139 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30153 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30827 | 9 | — | 0460-statistics-1.js |
| DISTS | 30837 | 7 | — | 0460-statistics-1.js |
| distCheck | 30846 | 7 | — | 0460-statistics-1.js |
| distPdf | 30854 | 14 | — | 0460-statistics-1.js |
| distMoments | 30889 | 7 | — | 0470-statistics-2.js |
| distRange | 30896 | 8 | — | 0470-statistics-2.js |
| distExpr | 30910 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30927 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30970 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30998 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31014 | 8 | — | 0470-statistics-2.js |
| tickNum | 31022 | 1 | — | 0470-statistics-2.js |
| binStep | 31026 | 10 | — | 0470-statistics-2.js |
| statPoly | 31037 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31058 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31060 | 1 | — | 0470-statistics-2.js |
| statsNow | 31066 | 1 | — | 0470-statistics-2.js |
| statsWith | 31073 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31085 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31108 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31122 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31864 | 5 | — | 0470-statistics-2.js |
| convertPane | 31871 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31878 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32291 | 1 | — | 0480-tools-1.js |
| toolMatches | 32292 | 6 | — | 0480-tools-1.js |
| toolTexts | 32303 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32316 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32325 | 4 | — | 0480-tools-1.js |
| toolMoment | 32334 | 1 | — | 0480-tools-1.js |
| toolCopy | 32335 | 1 | — | 0480-tools-1.js |
| toolKeep | 32336 | 1 | — | 0480-tools-1.js |
| toolMemo | 32338 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32339 | 1 | — | 0480-tools-1.js |
| itApi | 32340 | 8 | — | 0480-tools-1.js |
| loadCAD | 32349 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32355 | 4 | — | 0480-tools-1.js |
| cadApi | 32359 | 12 | — | 0480-tools-1.js |
| openCAD | 32371 | 4 | — | 0480-tools-1.js |
| pickCad | 32377 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32402 | 8 | — | 0480-tools-1.js |
| cadArrived | 32410 | 26 | — | 0480-tools-1.js |
| loadAR | 32437 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32440 | 4 | — | 0480-tools-1.js |
| arApi | 32446 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32453 | 3 | — | 0480-tools-1.js |
| loadTech | 32459 | 4 | — | 0480-tools-1.js |
| jsonOf | 32463 | 1 | — | 0480-tools-1.js |
| techApi | 32464 | 23 | — | 0480-tools-1.js |
| openTech | 32487 | 3 | — | 0480-tools-1.js |
| addToolLine | 32492 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32507 | 1 | — | 0480-tools-1.js |
| itKindOf | 32512 | 15 | — | 0480-tools-1.js |
| itWork | 32527 | 4 | — | 0480-tools-1.js |
| itPreview | 32532 | 8 | — | 0480-tools-1.js |
| itCommit | 32541 | 11 | — | 0480-tools-1.js |
| updateItBand | 32555 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32571 | 3 | — | 0480-tools-1.js |
| useTool | 32574 | 11 | — | 0480-tools-1.js |
| toolRow | 32585 | 5 | — | 0480-tools-1.js |
| openTools | 32590 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32656 | 2 | — | 0480-tools-1.js |
| PV | 32659 | 23 | — | 0480-tools-1.js |
| PHYS | 32684 | 144 | — | 0480-tools-1.js |
| sigDigits | 32829 | 8 | — | 0480-tools-1.js |
| sigRound | 32839 | 13 | — | 0480-tools-1.js |
| unitShow | 32853 | 1 | — | 0480-tools-1.js |
| supNum | 32854 | 1 | — | 0480-tools-1.js |
| unitDim | 32857 | 8 | — | 0480-tools-1.js |
| closedExpr | 32868 | 1 | — | 0480-tools-1.js |
| physValue | 32869 | 15 | — | 0480-tools-1.js |
| physParse | 32885 | 6 | — | 0480-tools-1.js |
| physSolve | 32892 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32933 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33128 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33129 | 1 | — | 0480-tools-1.js |
| prRng | 33132 | 5 | — | 0480-tools-1.js |
| prGcd | 33137 | 1 | — | 0480-tools-1.js |
| prQ | 33138 | 1 | — | 0480-tools-1.js |
| prQtext | 33139 | 1 | — | 0480-tools-1.js |
| prPoly | 33142 | 9 | — | 0480-tools-1.js |
| prMake | 33152 | 75 | — | 0480-tools-1.js |
| prSteps | 33228 | 1 | — | 0480-tools-1.js |
| prAsk | 33229 | 6 | — | 0480-tools-1.js |
| prAnswer | 33236 | 8 | — | 0480-tools-1.js |
| prParts | 33245 | 7 | — | 0480-tools-1.js |
| prJudge | 33253 | 23 | — | 0480-tools-1.js |
| prHint | 33277 | 11 | — | 0480-tools-1.js |
| prRedo | 33288 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33289 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33290 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33294 | 2 | — | 0480-tools-1.js |
| prIsIT | 33296 | 1 | — | 0480-tools-1.js |
| prSub | 33297 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33298 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33299 | 76 | — | 0480-tools-1.js |
| prAskIT | 33375 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33401 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33413 | 18 | — | 0480-tools-1.js |
| prHintIT | 33432 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33460 | 32 | — | 0480-tools-1.js |
| itGoName | 33608 | 6 | — | 0490-tools-2.js |
| itGo | 33614 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33619 | 23 | — | 0490-tools-2.js |
| openITIndex | 33642 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33656 | 13 | — | 0490-tools-2.js |
| prPrint | 33669 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33679 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33789 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33873 | 1 | — | 0490-tools-2.js |
| cardOf | 33882 | 1 | — | 0490-tools-2.js |
| levelName | 33883 | 1 | — | 0490-tools-2.js |
| openLearn | 33884 | 30 | — | 0490-tools-2.js |
| cardGraph | 33915 | 37 | — | 0490-tools-2.js |
| cardExample | 33956 | 18 | — | 0490-tools-2.js |
| cardSection | 33974 | 1 | — | 0490-tools-2.js |
| symLearned | 33991 | 1 | — | 0490-tools-2.js |
| symDictInto | 33992 | 26 | — | 0490-tools-2.js |
| symExample | 34022 | 7 | — | 0490-tools-2.js |
| symSlider | 34030 | 28 | — | 0490-tools-2.js |
| openSymCard | 34059 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34086 | 33 | — | 0490-tools-2.js |
| openCard | 34120 | 34 | — | 0490-tools-2.js |
| autoArgs | 34155 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34165 | 27 | — | 0490-tools-2.js |
| keyWhere | 34196 | 8 | — | 0490-tools-2.js |
| howShown | 34204 | 1 | — | 0490-tools-2.js |
| howGo | 34205 | 1 | — | 0490-tools-2.js |
| howRow | 34206 | 9 | — | 0490-tools-2.js |
| cardForLine | 34216 | 24 | — | 0490-tools-2.js |
| cardKeys | 34241 | 1 | — | 0490-tools-2.js |
| cardHow | 34246 | 7 | — | 0490-tools-2.js |
| lsE | 34254 | 1 | — | 0490-tools-2.js |
| lsS | 34255 | 1 | — | 0490-tools-2.js |
| ownText | 34257 | 1 | — | 0490-tools-2.js |
| lessonFill | 34268 | 10 | — | 0490-tools-2.js |
| prHow | 34280 | 1 | — | 0490-tools-2.js |
| unitSheet | 34283 | 10 | — | 0490-tools-2.js |
| newestLine | 34296 | 1 | — | 0490-tools-2.js |
| openToolId | 34297 | 1 | — | 0490-tools-2.js |
| open3dTry | 34298 | 7 | — | 0490-tools-2.js |
| needLine | 34305 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34306 | 36 | — | 0490-tools-2.js |
| openAppCard | 34342 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34361 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34366 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34374 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34386 | 8 | — | 0500-lists.js |
| openLists | 34394 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34404 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34471 | 2 | — | 0510-result-actions.js |
| copyActs | 34473 | 1 | — | 0510-result-actions.js |
| valueSheet | 34474 | 6 | — | 0510-result-actions.js |
| resultSheet | 34488 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34501 | 7 | — | 0510-result-actions.js |
| keepResult | 34515 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34689 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34897 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34939 | 1 | — | 0520-settings.js |
| updateChips | 34940 | 12 | — | 0520-settings.js |
| fitBar | 34960 | 6 | — | 0520-settings.js |
| fitEntry | 34980 | 15 | — | 0520-settings.js |
| fieldInSight | 34996 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35006 | 10 | — | 0520-settings.js |
| precisionOther | 35017 | 6 | — | 0520-settings.js |
| cycle | 35023 | 7 | — | 0520-settings.js |
| quickNow | 35034 | 1 | — | 0520-settings.js |
| quickSheet | 35035 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35057 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35079 | 5 | — | 0530-about.js |
| shareApp | 35085 | 6 | — | 0530-about.js |
| sendFeedback | 35093 | 9 | — | 0530-about.js |
| openAbout | 35102 | 51 | — | 0530-about.js |
| loadLicenses | 35154 | 10 | — | 0530-about.js |
| openLicenses | 35164 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35194 | 1 | — | 0540-pro.js |
| proPrompt | 35200 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35237 | 5 | — | 0540-pro.js |
| openTerms | 35245 | 1 | — | 0540-pro.js |
| cautionLine | 35251 | 4 | — | 0540-pro.js |
| joinSentences | 35256 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35261 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35273 | 1 | — | 0540-pro.js |
| PRO_LINE | 35275 | 24 | — | 0540-pro.js |
| PRO_INFO | 35300 | 32 | — | 0540-pro.js |
| proFeatures | 35336 | 7 | — | 0540-pro.js |
| proIco | 35366 | 6 | — | 0540-pro.js |
| freeFeatures | 35373 | 6 | — | 0540-pro.js |
| openPro | 35379 | 7 | — | 0540-pro.js |
| proStrip | 35390 | 18 | — | 0540-pro.js |
| fillPro | 35408 | 78 | — | 0540-pro.js |
| buyPro | 35486 | 4 | — | 0540-pro.js |
| restorePro | 35490 | 5 | — | 0540-pro.js |
| proChanged | 35496 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35512 | 30 | — | 0550-export.js |
| plainNumber | 35547 | 4 | — | 0550-export.js |
| clearHistImport | 35559 | 4 | histImport | 0550-export.js |
| importHistory | 35563 | 6 | histImport | 0550-export.js |
| csvContext | 35584 | 6 | — | 0550-export.js |
| readContext | 35590 | 13 | — | 0550-export.js |
| mapSnapshot | 35603 | 1 | — | 0550-export.js |
| fitFormOk | 35608 | 1 | — | 0550-export.js |
| histArith | 35609 | 1 | — | 0550-export.js |
| histValueOk | 35610 | 1 | — | 0550-export.js |
| saysExact | 35613 | 1 | — | 0550-export.js |
| keptValueOk | 35614 | 1 | — | 0550-export.js |
| histDec | 35622 | 1 | — | 0550-export.js |
| histKindCell | 35630 | 1 | — | 0550-export.js |
| histValueCell | 35638 | 1 | — | 0550-export.js |
| histSolFits | 35641 | 9 | — | 0550-export.js |
| histValueFits | 35653 | 21 | — | 0550-export.js |
| histToolFromFile | 35678 | 15 | — | 0550-export.js |
| exprForm | 35697 | 1 | — | 0550-export.js |
| histKeyExpr | 35698 | 1 | — | 0550-export.js |
| histFromComma | 35700 | 7 | — | 0550-export.js |
| histFromFile | 35711 | 6 | — | 0550-export.js |
| histExprFromFile | 35720 | 4 | — | 0550-export.js |
| histMinute | 35726 | 1 | — | 0550-export.js |
| histFileSame | 35739 | 23 | — | 0550-export.js |
| histAnswerKey | 35765 | 6 | — | 0550-export.js |
| histSameLine | 35774 | 2 | — | 0550-export.js |
| renumberRead | 35780 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35795 | 6 | — | 0550-export.js |
| parseHistoryFile | 35802 | 94 | — | 0550-export.js |
| histCsvKey | 35921 | 1 | — | 0550-export.js |
| readHistoryFile | 35930 | 85 | histPinned | 0550-export.js |
| historyFileText | 36019 | 1 | — | 0550-export.js |
| exportHistory | 36022 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36053 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36058 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36066 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36076 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36082 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36091 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36109 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36139 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36162 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36169 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36204 | 7 | — | 0570-back-pause.js |
| resetKeys | 36215 | 5 | — | 0570-back-pause.js |
| resetSheet | 36220 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36245 | 12 | — | 0570-back-pause.js |
| undoReady | 36259 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36263 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36265 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36268 | 7 | — | 0570-back-pause.js |
| resetAll | 36275 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36305 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36314 | 23 | — | 0570-back-pause.js |
| defsOf | 36337 | 1 | — | 0570-back-pause.js |
| namesGone | 36339 | 10 | — | 0570-back-pause.js |
| putBackLater | 36352 | 7 | — | 0570-back-pause.js |
| lostSheet | 36361 | 10 | — | 0570-back-pause.js |
| resetUndo | 36371 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36432 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36441 | 4 | — | 0570-back-pause.js |
| plainObj | 36445 | 1 | — | 0570-back-pause.js |
| keptInner | 36447 | 1 | — | 0570-back-pause.js |
| nameOk | 36449 | 1 | — | 0570-back-pause.js |
| textOk | 36450 | 1 | — | 0570-back-pause.js |
| defVarOk | 36451 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36452 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36455 | 2 | — | 0570-back-pause.js |
| backupValue | 36458 | 57 | — | 0570-back-pause.js |
| backupCheck | 36518 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36567 | 4 | — | 0570-back-pause.js |
| utf8Size | 36592 | 10 | — | 0570-back-pause.js |
| megabytes | 36602 | 1 | — | 0570-back-pause.js |
| groupedInt | 36603 | 1 | — | 0570-back-pause.js |
| backupOver | 36605 | 35 | — | 0570-back-pause.js |
| backupData | 36641 | 24 | — | 0570-back-pause.js |
| backupExport | 36665 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36702 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36716 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36734 | 13 | — | 0570-back-pause.js |
| backupArrived | 36748 | 7 | — | 0570-back-pause.js |
| backupSheet | 36756 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36786 | 1 | — | 0570-back-pause.js |
| defineEach | 36788 | 13 | — | 0570-back-pause.js |
| backupApply | 36801 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36852 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36853 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36886 | 3 | — | 0580-boot.js |
| activeSkin | 36889 | 1 | — | 0580-boot.js |
| skinFace | 36891 | 6 | — | 0580-boot.js |
| openSettingAt | 36898 | 8 | — | 0580-boot.js |
| openThemes | 36907 | 5 | — | 0580-boot.js |
| closeSkinTip | 36917 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36918 | 21 | skinTip | 0580-boot.js |
| tellBars | 36942 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36952 | 7 | — | 0580-boot.js |
| addKeyHint | 36960 | 4 | — | 0580-boot.js |
| syncKeyHints | 36964 | 6 | — | 0580-boot.js |
| fitKeyHints | 36972 | 13 | — | 0580-boot.js |
| applyTheme | 36986 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37017 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37041 | 19 | — | 0580-boot.js |
| chooseLanguage | 37063 | 5 | — | 0580-boot.js |
| langAutoLabel | 37069 | 5 | — | 0580-boot.js |
| langAutoNote | 37074 | 1 | — | 0580-boot.js |
| setLanguage | 37075 | 25 | — | 0580-boot.js |
| boot | 37124 | 29 | — | 0580-boot.js |
| startupMark | 37158 | 8 | — | 0580-boot.js |
| startEngine | 37166 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
