# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,567、ページの関数の一番上の関数 1,755、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24301 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32331 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31358 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25717 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5530 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24045 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33218 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29174 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27159 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14396 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36005 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17753 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26372 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23130 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9416 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34309 | 189 | tools | 0480-tools-1.js |
| build3d | 20438 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22123 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21208 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17976 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22922 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11837 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30958 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27528 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17232 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34048 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17496 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18540 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4959 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15099 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12006 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1829 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2824 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29411 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1651 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11158 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1836 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2329 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27709 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8532 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2791 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27822 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31231 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1833 | 57 | 2 | keepLine, releaseKept |
| histSel | 1811 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1838 | 8 | 2 | liveCell, liveCellOff |
| page | 2120 | 7 | 2 | setPage, settingsChanged |
| sugData | 13148 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1813 | 5 | 2 | memAdd, memOp |
| backupTip | 38194 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1811 | 4 | 2 | closeNews, showNews |
| fromBand | 1839 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5459 | 4 | 2 | commit, commitWork |
| ansLater | 563 | 3 | 2 | ansAgain, ansBack |
| committing | 5459 | 3 | 2 | commit, commitWork |
| skinTip | 38259 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1811 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1838 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1909 | 2 | 2 | autoFold, foldKeys |
| refitT | 824 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 905 | 1 | 2 | openSettings, saveSettings |
| livePending | 1837 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5459 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12495 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13148 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36897 | 1 | 2 | clearHistImport, importHistory |
| S | 873 | 81 | 1 | openSettings |
| NF | 937 | 44 | 1 | applyNumFmt |
| commaMode | 937 | 33 | 1 | applyNumFmt |
| engineReady | 3535 | 11 | 1 | startEngine |
| ansNos | 1669 | 10 | 1 | setAnsNos |
| PRO | 1214 | 6 | 1 | proChanged |
| keysFolded | 2373 | 6 | 1 | foldKeys |
| rpnKeys | 2284 | 5 | 1 | buildKeypad |
| dualKeys | 2329 | 5 | 1 | applyDualKeys |
| histTouching | 1852 | 4 | 1 | histTouchEnd |
| digitsSeen | 28600 | 4 | 1 | digitsMark |
| histReveal | 1842 | 3 | 1 | revealHistLine |
| pinch | 1969 | 3 | 1 | bindPinch |
| engineName | 36411 | 3 | 1 | startEngine |
| ansFromPage | 573 | 2 | 1 | setAnsFromPage |
| liveRes | 1837 | 2 | 1 | showPreview |
| progEl | 2501 | 2 | 1 | progBand |
| rpnEl | 2701 | 2 | 1 | rpnPaint |
| previewTimer | 3535 | 2 | 1 | exprChanged |
| busyTimer | 5459 | 2 | 1 | commitWork |
| flashTimer | 5824 | 2 | 1 | flashRecorded |
| iRad | 15505 | 2 | 1 | computeCurveSolid |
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
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 579 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 802 | 1 | — | 0040-settings.js |
| clampText | 803 | 1 | — | 0040-settings.js |
| textFactor | 804 | 1 | — | 0040-settings.js |
| textScale | 805 | 1 | — | 0040-settings.js |
| histScale | 806 | 1 | — | 0040-settings.js |
| wrapMode | 814 | 1 | — | 0040-settings.js |
| wrapChars | 815 | 1 | — | 0040-settings.js |
| applyWrap | 816 | 5 | — | 0040-settings.js |
| applyTextSize | 825 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 841 | 5 | refitT | 0040-settings.js |
| setTextFactor | 848 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 919 | 4 | — | 0050-number-format.js |
| localeFormat | 926 | 11 | — | 0050-number-format.js |
| groupLike | 944 | 14 | — | 0050-number-format.js |
| applyNumFmt | 959 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 991 | 14 | — | 0050-number-format.js |
| isDigit | 1005 | 1 | — | 0050-number-format.js |
| ungroupDots | 1011 | 5 | — | 0050-number-format.js |
| unApart | 1019 | 1 | — | 0050-number-format.js |
| toInternal | 1020 | 12 | — | 0050-number-format.js |
| basedPoint | 1033 | 1 | — | 0050-number-format.js |
| toDisplay | 1038 | 1 | — | 0050-number-format.js |
| answerDisplay | 1040 | 1 | — | 0050-number-format.js |
| withSigns | 1041 | 7 | — | 0050-number-format.js |
| displayed | 1048 | 8 | — | 0050-number-format.js |
| mathSource | 1073 | 13 | — | 0050-number-format.js |
| commaMath | 1087 | 17 | — | 0050-number-format.js |
| decSign | 1105 | 1 | — | 0050-number-format.js |
| digitSpaces | 1117 | 27 | — | 0050-number-format.js |
| groupedRun | 1147 | 11 | — | 0050-number-format.js |
| barsProblem | 1161 | 5 | — | 0050-number-format.js |
| formatProblem | 1167 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1215 | 8 | — | 0060-pro.js |
| proOffered | 1223 | 1 | — | 0060-pro.js |
| hasPro | 1224 | 1 | — | 0060-pro.js |
| proGate | 1295 | 6 | — | 0060-pro.js |
| maxPrecision | 1301 | 1 | — | 0060-pro.js |
| try3dLeft | 1311 | 4 | — | 0060-pro.js |
| can3d | 1315 | 1 | — | 0060-pro.js |
| may3d | 1317 | 1 | — | 0060-pro.js |
| open3dOk | 1319 | 6 | — | 0060-pro.js |
| startTry3d | 1325 | 6 | — | 0060-pro.js |
| endTry3d | 1332 | 7 | — | 0060-pro.js |
| showTry3d | 1339 | 1 | — | 0060-pro.js |
| trycadLeft | 1344 | 1 | — | 0060-pro.js |
| trycadMark | 1348 | 1 | — | 0060-pro.js |
| trycadWasOn | 1349 | 1 | — | 0060-pro.js |
| cadOk | 1350 | 12 | — | 0060-pro.js |
| endTrycad | 1362 | 6 | — | 0060-pro.js |
| left3d | 1370 | 6 | — | 0060-pro.js |
| reviewApi | 1400 | 4 | — | 0060-pro.js |
| reviewRec | 1404 | 1 | — | 0060-pro.js |
| installTime | 1412 | 6 | — | 0060-pro.js |
| reviewWhy | 1419 | 22 | — | 0060-pro.js |
| reviewMoment | 1442 | 6 | — | 0060-pro.js |
| askReview | 1448 | 6 | — | 0060-pro.js |
| reviewNote | 1454 | 1 | — | 0060-pro.js |
| noteUse | 1460 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1465 | 9 | — | 0060-pro.js |
| reviewDone | 1475 | 7 | — | 0060-pro.js |
| decimalsOnly | 1489 | 1 | — | 0060-pro.js |
| optsFor | 1490 | 4 | — | 0060-pro.js |
| addNotes | 1497 | 4 | — | 0060-pro.js |
| exactBeside | 1504 | 4 | — | 0060-pro.js |
| plainerForms | 1508 | 18 | — | 0060-pro.js |
| engineOpts | 1526 | 7 | — | 0060-pro.js |
| timeLimit | 1556 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1574 | 14 | — | 0070-history.js |
| histLineCheck | 1616 | 16 | — | 0070-history.js |
| validAnsNo | 1632 | 1 | — | 0070-history.js |
| histNoOf | 1650 | 1 | — | 0070-history.js |
| numberLines | 1653 | 6 | histNo | 0070-history.js |
| ansSkip | 1668 | 1 | — | 0070-history.js |
| setAnsNos | 1677 | 4 | ansNos | 0070-history.js |
| ansOf | 1683 | 13 | — | 0070-history.js |
| ansFollowHistory | 1698 | 9 | — | 0070-history.js |
| ansOfNow | 1708 | 7 | — | 0070-history.js |
| keepAsAns | 1717 | 15 | — | 0070-history.js |
| ansAgain | 1732 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1755 | 6 | — | 0070-history.js |
| ansNowAt | 1762 | 6 | — | 0070-history.js |
| toAsk | 1783 | 1 | — | 0070-history.js |
| askUses | 1784 | 16 | — | 0070-history.js |
| saveHistoryNow | 1801 | 1 | — | 0070-history.js |
| trimHistory | 1804 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1863 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1869 | 1 | — | 0080-elements-1.js |
| histUser | 1870 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1871 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1897 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1912 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1923 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1945 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1951 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1970 | 1 | — | 0080-elements-1.js |
| pinchApply | 1973 | 9 | — | 0080-elements-1.js |
| freezeLong | 1986 | 9 | — | 0080-elements-1.js |
| thawLong | 1995 | 1 | — | 0080-elements-1.js |
| bindPinch | 1996 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2106 | 1 | — | 0080-elements-1.js |
| makeKey | 2145 | 46 | — | 0080-elements-1.js |
| bindPress | 2194 | 25 | — | 0080-elements-1.js |
| openVarPop | 2222 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2234 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2240 | 1 | — | 0080-elements-1.js |
| symPage | 2244 | 23 | — | 0080-elements-1.js |
| symFields | 2268 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2285 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2331 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2354 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2355 | 12 | — | 0080-elements-1.js |
| foldKeys | 2374 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2390 | 35 | — | 0080-elements-1.js |
| setPage | 2425 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2438 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2451 | 9 | — | 0080-elements-1.js |
| progOn | 2471 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2472 | 4 | — | 0080-elements-1.js |
| progType | 2477 | 7 | — | 0080-elements-1.js |
| progInt | 2485 | 5 | — | 0080-elements-1.js |
| progParts | 2490 | 11 | — | 0080-elements-1.js |
| progBand | 2502 | 10 | progEl | 0080-elements-1.js |
| progSave | 2512 | 1 | — | 0080-elements-1.js |
| rpnClean | 2528 | 10 | — | 0080-elements-1.js |
| rpnItem | 2539 | 8 | — | 0080-elements-1.js |
| rpnLine | 2548 | 1 | — | 0080-elements-1.js |
| rpnFill | 2550 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2557 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2564 | 1 | — | 0080-elements-1.js |
| rpnSave | 2566 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2567 | 1 | — | 0080-elements-1.js |
| rpnKey | 2571 | 7 | — | 0080-elements-1.js |
| rpnArg | 2581 | 14 | — | 0080-elements-1.js |
| rpnWork | 2598 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2608 | 1 | — | 0080-elements-1.js |
| rpnTake | 2609 | 16 | — | 0080-elements-1.js |
| rpnOp | 2625 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2650 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2661 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2672 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2678 | 7 | — | 0080-elements-1.js |
| rpnShown | 2689 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2702 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2731 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2734 | 6 | — | 0080-elements-1.js |
| progRefresh | 2741 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2746 | 37 | — | 0080-elements-1.js |
| offerUndo | 2792 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2797 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2815 | 6 | — | 0080-elements-1.js |
| nfOpts | 2825 | 1 | — | 0080-elements-1.js |
| tgt | 2829 | 1 | — | 0080-elements-1.js |
| boxed | 2829 | 1 | — | 0080-elements-1.js |
| targetChanged | 2832 | 1 | — | 0080-elements-1.js |
| boxSelected | 2834 | 1 | — | 0080-elements-1.js |
| insert | 2837 | 34 | — | 0080-elements-1.js |
| naturalKey | 2876 | 17 | — | 0080-elements-1.js |
| naturalMove | 2895 | 11 | — | 0080-elements-1.js |
| mlOn | 2914 | 1 | — | 0080-elements-1.js |
| mlSetup | 2925 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2956 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2958 | 1 | — | 0080-elements-1.js |
| mlFromField | 2962 | 22 | — | 0080-elements-1.js |
| mlPlain | 2984 | 5 | — | 0080-elements-1.js |
| mlChanged | 2991 | 9 | — | 0080-elements-1.js |
| mlText | 3000 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3001 | 2 | — | 0080-elements-1.js |
| mlWords | 3004 | 5 | — | 0080-elements-1.js |
| mlInsert | 3010 | 14 | — | 0080-elements-1.js |
| mlAction | 3025 | 8 | — | 0080-elements-1.js |
| action | 3033 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3123 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3242 | 14 | — | 0080-elements-1.js |
| autosize | 3256 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3278 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3285 | 15 | — | 0080-elements-1.js |
| revealX | 3300 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3323 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3358 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3359 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3395 | 1 | — | 0086-key-modes.js |
| kmParen | 3397 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3403 | 5 | — | 0086-key-modes.js |
| kmBuild | 3408 | 12 | — | 0086-key-modes.js |
| kmTitle | 3420 | 1 | — | 0086-key-modes.js |
| kmChoose | 3421 | 5 | — | 0086-key-modes.js |
| kmSet | 3426 | 4 | — | 0086-key-modes.js |
| kmSync | 3431 | 22 | — | 0086-key-modes.js |
| kmLeave | 3454 | 1 | — | 0086-key-modes.js |
| focusExpr | 3455 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3469 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3488 | 9 | — | 0090-elements-2.js |
| givenExpr | 3504 | 21 | — | 0090-elements-2.js |
| normalizeField | 3525 | 7 | — | 0090-elements-2.js |
| noteField | 3542 | 9 | — | 0090-elements-2.js |
| stepField | 3551 | 13 | — | 0090-elements-2.js |
| syncTyping | 3566 | 1 | — | 0090-elements-2.js |
| exprChanged | 3567 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3588 | 1 | — | 0090-elements-2.js |
| asRead | 3589 | 1 | — | 0090-elements-2.js |
| treeProblem | 3591 | 23 | — | 0090-elements-2.js |
| isOpen | 3615 | 1 | — | 0090-elements-2.js |
| updateMathView | 3619 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3652 | 9 | — | 0090-elements-2.js |
| mathMarks | 3664 | 9 | — | 0090-elements-2.js |
| naturalSource | 3677 | 8 | — | 0090-elements-2.js |
| revealAt | 3685 | 10 | — | 0090-elements-2.js |
| revealIn | 3696 | 5 | — | 0090-elements-2.js |
| inputNotes | 3746 | 70 | — | 0090-elements-2.js |
| withNotes | 3818 | 10 | — | 0090-elements-2.js |
| previewFor | 3830 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3855 | 9 | — | 0090-elements-2.js |
| previewRefs | 3867 | 9 | — | 0090-elements-2.js |
| runPreview | 3876 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3913 | 16 | — | 0090-elements-2.js |
| resultOf | 3931 | 1 | — | 0090-elements-2.js |
| shownText | 3932 | 6 | — | 0090-elements-2.js |
| displayResult | 3938 | 6 | — | 0090-elements-2.js |
| copyResultText | 3946 | 5 | — | 0090-elements-2.js |
| latexOf | 3954 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3988 | 20 | — | 0090-elements-2.js |
| ungroupText | 4010 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4016 | 4 | — | 0090-elements-2.js |
| resultText | 4020 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4031 | 40 | — | 0090-elements-2.js |
| supText | 4084 | 1 | — | 0090-elements-2.js |
| topApprox | 4086 | 13 | — | 0090-elements-2.js |
| resultLines | 4100 | 7 | — | 0090-elements-2.js |
| hasUnits | 4108 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4114 | 7 | — | 0090-elements-2.js |
| numberNodes | 4124 | 41 | — | 0090-elements-2.js |
| plainInto | 4166 | 14 | — | 0090-elements-2.js |
| groupText | 4186 | 14 | — | 0090-elements-2.js |
| mathWords | 4204 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4268 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4299 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4336 | 7 | — | 0090-elements-2.js |
| showResult | 4343 | 20 | — | 0090-elements-2.js |
| showReply | 4363 | 1 | — | 0090-elements-2.js |
| fitLines | 4366 | 33 | — | 0090-elements-2.js |
| isMathWord | 4402 | 1 | — | 0090-elements-2.js |
| mathResult | 4405 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4616 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4617 | 6 | — | 0090-elements-2.js |
| argName | 4703 | 8 | — | 0090-elements-2.js |
| argNames | 4711 | 1 | — | 0090-elements-2.js |
| kindText | 4712 | 7 | — | 0090-elements-2.js |
| localMessage | 4721 | 16 | — | 0090-elements-2.js |
| sayable | 4745 | 1 | — | 0090-elements-2.js |
| POLE | 4746 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4747 | 1 | — | 0090-elements-2.js |
| typedCall | 4749 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4753 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4764 | 1 | — | 0100-giac-1.js |
| casKind | 4768 | 4 | — | 0100-giac-1.js |
| lateReply | 4772 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4774 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4787 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4788 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4798 | 7 | — | 0100-giac-1.js |
| casHint | 4806 | 13 | — | 0100-giac-1.js |
| casLoad | 4822 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4826 | 9 | — | 0100-giac-1.js |
| casFailText | 4837 | 1 | — | 0100-giac-1.js |
| casPlain | 4844 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4845 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4850 | 6 | — | 0100-giac-1.js |
| casChecks | 4859 | 1 | — | 0100-giac-1.js |
| casSame | 4860 | 1 | — | 0100-giac-1.js |
| casClose | 4860 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4861 | 1 | — | 0100-giac-1.js |
| casCheck | 4861 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4868 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4898 | 21 | — | 0100-giac-1.js |
| casAngled | 4924 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4930 | 16 | — | 0100-giac-1.js |
| casSigned | 4949 | 9 | — | 0100-giac-1.js |
| casTry | 4959 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5107 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5130 | 64 | — | 0100-giac-1.js |
| whyNone | 5195 | 6 | — | 0100-giac-1.js |
| topArgs | 5202 | 10 | — | 0100-giac-1.js |
| orderNote | 5214 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5217 | 1 | — | 0100-giac-1.js |
| engineForm | 5218 | 1 | — | 0100-giac-1.js |
| exactAgain | 5229 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5240 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5278 | 15 | — | 0100-giac-1.js |
| quantityName | 5293 | 1 | — | 0100-giac-1.js |
| dimText | 5295 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5307 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5312 | 25 | — | 0100-giac-1.js |
| showPreview | 5345 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5357 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5358 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5359 | 36 | — | 0100-giac-1.js |
| inchHint | 5398 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5412 | 1 | — | 0100-giac-1.js |
| symbolNote | 5415 | 21 | — | 0100-giac-1.js |
| inNote | 5437 | 4 | — | 0100-giac-1.js |
| inchNote | 5441 | 10 | — | 0100-giac-1.js |
| cutMessage | 5452 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5474 | 1 | — | 0100-giac-1.js |
| fieldStep | 5475 | 1 | — | 0100-giac-1.js |
| later | 5476 | 1 | — | 0100-giac-1.js |
| waits | 5477 | 1 | — | 0100-giac-1.js |
| commit | 5498 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5517 | 7 | — | 0100-giac-1.js |
| exactCame | 5527 | 3 | — | 0100-giac-1.js |
| commitWork | 5530 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5816 | 1 | — | 0100-giac-1.js |
| keptStale | 5817 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5821 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5825 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5835 | 12 | — | 0100-giac-1.js |
| keepLine | 5847 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5888 | 20 | — | 0100-giac-1.js |
| releaseKept | 5910 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5942 | 1 | — | 0100-giac-1.js |
| keptCut | 5949 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6000 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6025 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6053 | 16 | — | 0100-giac-1.js |
| definitionMade | 6069 | 27 | — | 0100-giac-1.js |
| setInput | 6096 | 12 | — | 0100-giac-1.js |
| hasAns | 6114 | 1 | — | 0110-giac-2.js |
| ansResolved | 6115 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6136 | 7 | — | 0110-giac-2.js |
| announce | 6168 | 7 | — | 0110-giac-2.js |
| formBoxes | 6201 | 1 | — | 0110-giac-2.js |
| cfRow | 6203 | 1 | — | 0110-giac-2.js |
| cfCol | 6204 | 1 | — | 0110-giac-2.js |
| cfOp | 6205 | 1 | — | 0110-giac-2.js |
| cfBig | 6206 | 1 | — | 0110-giac-2.js |
| cfT | 6207 | 1 | — | 0110-giac-2.js |
| cfLbl | 6208 | 1 | — | 0110-giac-2.js |
| textWidth | 6308 | 1 | — | 0110-giac-2.js |
| cfTeX | 6310 | 1 | — | 0110-giac-2.js |
| renderTeX | 6311 | 4 | — | 0110-giac-2.js |
| scanBox | 6319 | 11 | — | 0110-giac-2.js |
| boxText | 6331 | 5 | — | 0110-giac-2.js |
| asUnknown | 6339 | 5 | — | 0110-giac-2.js |
| formUnknown | 6347 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6349 | 9 | — | 0110-giac-2.js |
| formVar | 6359 | 5 | — | 0110-giac-2.js |
| formValue | 6364 | 10 | — | 0110-giac-2.js |
| eqNames | 6375 | 4 | — | 0110-giac-2.js |
| countEq | 6379 | 1 | — | 0110-giac-2.js |
| formProblems | 6381 | 36 | — | 0110-giac-2.js |
| formMissing | 6418 | 9 | — | 0110-giac-2.js |
| openForm | 6428 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6551 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6613 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6637 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6687 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6691 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6726 | 7 | — | 0110-giac-2.js |
| showCellPos | 6733 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6738 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6767 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6777 | 1 | — | 0110-giac-2.js |
| buildEquations | 6778 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6812 | 2 | — | 0110-giac-2.js |
| removeEquation | 6814 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6825 | 6 | — | 0110-giac-2.js |
| eqSide | 6832 | 5 | — | 0110-giac-2.js |
| solveExpr | 6837 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6851 | 4 | — | 0110-giac-2.js |
| closeForm | 6855 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6867 | 4 | — | 0110-giac-2.js |
| focusBox | 6874 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6883 | 11 | — | 0110-giac-2.js |
| formEnter | 6897 | 17 | — | 0110-giac-2.js |
| formChanged | 6914 | 68 | — | 0110-giac-2.js |
| revealResult | 6986 | 14 | — | 0110-giac-2.js |
| formInsert | 7001 | 17 | — | 0110-giac-2.js |
| formCalculate | 7018 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7051 | 8 | — | 0110-giac-2.js |
| formRestore | 7059 | 8 | — | 0110-giac-2.js |
| formRemember | 7068 | 19 | — | 0110-giac-2.js |
| keepDraft | 7090 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7095 | 5 | — | 0110-giac-2.js |
| formStep | 7101 | 14 | — | 0110-giac-2.js |
| formClear | 7115 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7126 | 23 | — | 0110-giac-2.js |
| matrixCells | 7150 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7160 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7173 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7190 | 11 | — | 0110-giac-2.js |
| pasteValue | 7203 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7211 | 10 | — | 0110-giac-2.js |
| pastedValues | 7222 | 12 | — | 0110-giac-2.js |
| pasteText | 7236 | 6 | — | 0110-giac-2.js |
| clipApi | 7245 | 1 | — | 0110-giac-2.js |
| clipShow | 7248 | 4 | — | 0110-giac-2.js |
| clipLook | 7252 | 8 | — | 0110-giac-2.js |
| clipPaste | 7260 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7273 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7340 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7349 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7378 | 27 | — | 0110-giac-2.js |
| parseBlock | 7405 | 17 | — | 0110-giac-2.js |
| formPaste | 7422 | 42 | — | 0110-giac-2.js |
| splitTop | 7466 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7477 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7520 | 9 | — | 0110-giac-2.js |
| hasX | 7535 | 1 | — | 0110-giac-2.js |
| r6 | 7536 | 1 | — | 0110-giac-2.js |
| eqVars | 7537 | 4 | — | 0110-giac-2.js |
| formGraphable | 7541 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7561 | 12 | — | 0110-giac-2.js |
| around | 7573 | 1 | — | 0110-giac-2.js |
| pairText | 7574 | 1 | — | 0110-giac-2.js |
| formGraph | 7575 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7659 | 11 | — | 0120-giac-3.js |
| plotSystem | 7671 | 15 | — | 0120-giac-3.js |
| matrixRows | 7697 | 15 | — | 0120-giac-3.js |
| graphRoute | 7712 | 39 | — | 0120-giac-3.js |
| graphOf | 7751 | 23 | — | 0120-giac-3.js |
| graphLabel | 7775 | 2 | — | 0120-giac-3.js |
| plottable | 7782 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7791 | 1 | — | 0120-giac-3.js |
| beforeClose | 7793 | 4 | — | 0120-giac-3.js |
| selectBox | 7799 | 17 | — | 0120-giac-3.js |
| firstPart | 7818 | 1 | — | 0120-giac-3.js |
| referenceParts | 7832 | 1 | — | 0120-giac-3.js |
| referenceText | 7833 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7834 | 1 | — | 0120-giac-3.js |
| lineRefs | 7836 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7837 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7864 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7886 | 1 | — | 0120-giac-3.js |
| refsPut | 7888 | 22 | — | 0120-giac-3.js |
| putAns | 7914 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7925 | 1 | — | 0120-giac-3.js |
| isOwnName | 7936 | 1 | — | 0120-giac-3.js |
| ansApart | 7937 | 1 | — | 0120-giac-3.js |
| ansFixed | 7938 | 12 | — | 0120-giac-3.js |
| ansNot | 7950 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7964 | 1 | — | 0120-giac-3.js |
| hasConstant | 7997 | 4 | — | 0120-giac-3.js |
| rowValue | 8002 | 9 | — | 0120-giac-3.js |
| insertText | 8015 | 1 | — | 0120-giac-3.js |
| wrapValue | 8016 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8019 | 7 | — | 0120-giac-3.js |
| roundHowText | 8027 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8033 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8039 | 1 | — | 0120-giac-3.js |
| sureZeros | 8044 | 5 | — | 0120-giac-3.js |
| farFrom | 8050 | 8 | — | 0120-giac-3.js |
| halfUlp | 8059 | 1 | — | 0120-giac-3.js |
| keptValue | 8067 | 10 | — | 0120-giac-3.js |
| applyUnc | 8079 | 1 | — | 0120-giac-3.js |
| settlePM | 8084 | 1 | — | 0120-giac-3.js |
| settleUnc | 8089 | 23 | — | 0120-giac-3.js |
| pmRight | 8129 | 1 | — | 0120-giac-3.js |
| lossKind | 8130 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8145 | 1 | — | 0120-giac-3.js |
| lossFound | 8149 | 18 | — | 0120-giac-3.js |
| settleLoss | 8169 | 35 | — | 0120-giac-3.js |
| lossPreview | 8206 | 6 | — | 0120-giac-3.js |
| decParts | 8214 | 1 | — | 0120-giac-3.js |
| sigDigits | 8216 | 1 | — | 0120-giac-3.js |
| roundSig | 8218 | 1 | — | 0120-giac-3.js |
| decAgree | 8220 | 1 | — | 0120-giac-3.js |
| curPrecision | 8222 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8226 | 1 | — | 0120-giac-3.js |
| ansBack | 8242 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8260 | 1 | — | 0120-giac-3.js |
| bigGet | 8266 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8269 | 1 | — | 0120-giac-3.js |
| bigTried | 8270 | 1 | — | 0120-giac-3.js |
| hpGet | 8271 | 1 | — | 0120-giac-3.js |
| selUnc | 8275 | 5 | — | 0120-giac-3.js |
| lineUsable | 8281 | 1 | — | 0120-giac-3.js |
| refApprox | 8283 | 7 | — | 0120-giac-3.js |
| refineRefs | 8294 | 36 | — | 0120-giac-3.js |
| askExact | 8336 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8344 | 10 | — | 0120-giac-3.js |
| knowSure | 8356 | 26 | — | 0120-giac-3.js |
| sureRefs | 8383 | 6 | — | 0120-giac-3.js |
| lineAgain | 8394 | 1 | — | 0120-giac-3.js |
| ungrouped | 8395 | 1 | — | 0120-giac-3.js |
| bigExact | 8396 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8437 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8449 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8455 | 4 | — | 0120-giac-3.js |
| insertResult | 8460 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8499 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8508 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8510 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8516 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8517 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8525 | 1 | — | 0120-giac-3.js |
| renderHistory | 8533 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8572 | 4 | — | 0120-giac-3.js |
| drawOlder | 8576 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8591 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8595 | 12 | — | 0120-giac-3.js |
| historyItem | 8608 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8671 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8697 | 16 | — | 0120-giac-3.js |
| oneItems | 8720 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8721 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8722 | 11 | — | 0120-giac-3.js |
| oneLines | 8733 | 14 | — | 0120-giac-3.js |
| edgeFade | 8749 | 6 | — | 0120-giac-3.js |
| fadeSel | 8759 | 1 | — | 0120-giac-3.js |
| fadesIn | 8760 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8773 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8785 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8816 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8868 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8869 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8877 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8912 | 1 | — | 0120-giac-3.js |
| historyMenu | 8913 | 93 | — | 0120-giac-3.js |
| functionOfX | 9009 | 8 | — | 0120-giac-3.js |
| outerParens | 9018 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9037 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9096 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9106 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9116 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9129 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9134 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9146 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9148 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9161 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9164 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9184 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9190 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9191 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9198 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9228 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9229 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9233 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9251 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9369 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9416 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9607 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9669 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9704 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9725 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10839 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10853 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10856 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10862 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10863 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10880 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10884 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10885 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10897 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10907 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10969 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11009 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11142 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11184 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11191 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11192 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11204 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11205 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11206 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11207 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11213 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11239 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11250 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11264 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11332 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11374 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11383 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11392 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11401 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11411 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11427 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11435 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11441 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11457 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11462 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11474 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11475 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11477 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11480 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11486 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11499 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11500 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11502 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11509 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11527 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11538 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11543 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11557 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11573 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11580 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11588 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11589 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11638 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11640 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11687 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11705 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11713 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11734 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11735 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11748 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11764 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11798 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11812 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11819 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11820 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11832 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11837 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11998 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12008 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12026 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12035 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12056 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12062 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12083 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12089 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12099 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12114 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12146 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12151 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12190 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12220 | 4 | — | 0150-a-line-of-the.js |
| layers | 12224 | 17 | — | 0150-a-line-of-the.js |
| panel | 12243 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12288 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12363 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12371 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12388 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12439 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12469 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12496 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12501 | 14 | — | 0160-examples.js |
| runStarter | 12515 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12525 | 1 | — | 0160-examples.js |
| useExample | 12667 | 4 | — | 0160-examples.js |
| openExamples | 12671 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12707 | 8 | — | 0170-catalogs.js |
| readCatalog | 12715 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12769 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12777 | 7 | — | 0170-catalogs.js |
| catName | 12825 | 1 | — | 0170-catalogs.js |
| openCatalog | 12987 | 68 | — | 0170-catalogs.js |
| localName | 13060 | 8 | — | 0170-catalogs.js |
| catalogRow | 13068 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13108 | 6 | — | 0170-catalogs.js |
| argSep | 13116 | 1 | — | 0170-catalogs.js |
| syntaxText | 13117 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13128 | 4 | — | 0170-catalogs.js |
| useItem | 13132 | 5 | — | 0170-catalogs.js |
| unitText | 13175 | 5 | — | 0170-catalogs.js |
| loadSugData | 13180 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13187 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13215 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13231 | 15 | — | 0170-catalogs.js |
| unitsIn | 13248 | 14 | — | 0170-catalogs.js |
| unitNote | 13262 | 1 | — | 0170-catalogs.js |
| conversionChips | 13290 | 13 | — | 0170-catalogs.js |
| nameChips | 13305 | 40 | — | 0170-catalogs.js |
| unitCategory | 13346 | 4 | — | 0170-catalogs.js |
| showSuggest | 13350 | 11 | — | 0170-catalogs.js |
| applySuggest | 13362 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13389 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13431 | 62 | — | 0170-catalogs.js |
| argContext | 13499 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13517 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13554 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13586 | 1 | — | 0180-plot.js |
| topParts | 13588 | 12 | — | 0180-plot.js |
| topEquals | 13601 | 9 | — | 0180-plot.js |
| polarText | 13611 | 1 | — | 0180-plot.js |
| lineItems | 13613 | 28 | — | 0180-plot.js |
| equal2dKey | 13645 | 1 | — | 0180-plot.js |
| equal2dFor | 13646 | 9 | — | 0180-plot.js |
| plotItems | 13655 | 7 | — | 0180-plot.js |
| itemDefines | 13665 | 1 | — | 0180-plot.js |
| boxKind | 13680 | 1 | — | 0180-plot.js |
| tRange | 13682 | 1 | — | 0180-plot.js |
| sampleCurve | 13684 | 28 | — | 0180-plot.js |
| marchCells | 13714 | 48 | — | 0180-plot.js |
| gridAxis | 13762 | 1 | — | 0180-plot.js |
| computeImplicit | 13764 | 50 | — | 0180-plot.js |
| implicitWindow | 13815 | 8 | — | 0180-plot.js |
| shownExpr | 13826 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13838 | 1 | — | 0190-sliders.js |
| fkLetters | 13841 | 4 | — | 0190-sliders.js |
| sliderLetters | 13845 | 10 | — | 0190-sliders.js |
| withSliders | 13856 | 4 | — | 0190-sliders.js |
| sliderOf | 13863 | 9 | — | 0190-sliders.js |
| sliderSet | 13872 | 5 | — | 0190-sliders.js |
| sliderValues | 13877 | 5 | — | 0190-sliders.js |
| sliderShown | 13882 | 1 | — | 0190-sliders.js |
| sliderBox | 13885 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14013 | 22 | — | 0190-sliders.js |
| sliderGif | 14037 | 39 | — | 0190-sliders.js |
| frameWithBand | 14077 | 12 | — | 0190-sliders.js |
| closedCurve | 14091 | 6 | — | 0190-sliders.js |
| selfCrossings | 14103 | 35 | — | 0190-sliders.js |
| crossesItself | 14138 | 40 | — | 0190-sliders.js |
| polarCover | 14187 | 42 | — | 0190-sliders.js |
| overlapShare | 14229 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14269 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14300 | 1 | — | 0190-sliders.js |
| curveValue | 14301 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14322 | 23 | — | 0190-sliders.js |
| computeCurves | 14345 | 12 | — | 0190-sliders.js |
| curvesBox | 14358 | 8 | — | 0190-sliders.js |
| drawCurves | 14366 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14386 | 10 | — | 0190-sliders.js |
| openPlot | 14396 | 212 | — | 0190-sliders.js |
| openPlotWith | 14616 | 30 | — | 0190-sliders.js |
| askEngine | 14651 | 4 | — | 0190-sliders.js |
| askNumber | 14660 | 4 | — | 0190-sliders.js |
| askText | 14666 | 1 | — | 0190-sliders.js |
| withoutC | 14670 | 8 | — | 0190-sliders.js |
| applyPending | 14679 | 45 | — | 0190-sliders.js |
| compute | 14724 | 98 | — | 0190-sliders.js |
| autoView | 14822 | 50 | — | 0190-sliders.js |
| ctlRoom | 14873 | 4 | — | 0190-sliders.js |
| withoutRoom | 14878 | 5 | — | 0190-sliders.js |
| gifRoom | 14884 | 5 | — | 0190-sliders.js |
| niceStep | 14889 | 6 | — | 0190-sliders.js |
| fmt | 14896 | 7 | — | 0190-sliders.js |
| gridValues | 14905 | 8 | — | 0190-sliders.js |
| viewOk | 14914 | 4 | — | 0190-sliders.js |
| draw | 14918 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15029 | 27 | — | 0190-sliders.js |
| shortValue | 15058 | 10 | — | 0190-sliders.js |
| zoom | 15068 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15099 | 134 | — | 0190-sliders.js |
| showPoint | 15233 | 22 | — | 0190-sliders.js |
| setItems | 15256 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15288 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15336 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15337 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15342 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15358 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15362 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15363 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15378 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15407 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15417 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15442 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15503 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15511 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15515 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15526 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15537 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15547 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15573 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15591 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15615 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15627 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15649 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15669 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15692 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15702 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15716 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15742 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15744 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15750 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15765 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15773 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15775 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15795 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15818 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15824 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15831 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15853 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15884 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15890 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15900 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15932 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15952 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15954 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15964 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15982 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15990 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15997 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16014 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16026 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16039 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16041 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16046 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16052 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16053 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16055 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16056 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16063 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16073 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16081 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16133 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16138 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16146 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16161 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16193 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16261 | 62 | — | 0230-area.js |
| syncAreaBox | 16324 | 8 | — | 0230-area.js |
| setAreaOpen | 16334 | 11 | — | 0230-area.js |
| revToggled | 16347 | 11 | — | 0230-area.js |
| revFailed | 16366 | 6 | — | 0230-area.js |
| revLit | 16372 | 1 | — | 0230-area.js |
| revTo3d | 16373 | 25 | — | 0230-area.js |
| revHint | 16400 | 13 | — | 0230-area.js |
| revReady | 16415 | 7 | — | 0230-area.js |
| buildShapes | 16426 | 27 | — | 0230-area.js |
| buildShapes2d | 16453 | 1 | — | 0230-area.js |
| drawShape2d | 16456 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16468 | 23 | — | 0230-area.js |
| areaG | 16491 | 1 | — | 0230-area.js |
| areaTyped | 16495 | 1 | — | 0230-area.js |
| areaPairChanged | 16496 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16568 | 16 | — | 0230-area.js |
| findCrossings | 16588 | 44 | — | 0230-area.js |
| crossingsOver | 16635 | 12 | — | 0230-area.js |
| niceNumber | 16649 | 14 | — | 0230-area.js |
| short | 16663 | 1 | — | 0230-area.js |
| splitRoots | 16665 | 8 | — | 0230-area.js |
| computeArea | 16676 | 11 | — | 0230-area.js |
| areaNotDrawn | 16688 | 10 | — | 0230-area.js |
| areaKey | 16699 | 4 | — | 0230-area.js |
| showAreaMode | 16703 | 7 | — | 0230-area.js |
| setAreaMode | 16710 | 11 | — | 0230-area.js |
| revealArea | 16722 | 9 | — | 0230-area.js |
| computeAreaOnly | 16732 | 95 | — | 0230-area.js |
| seriesY | 16829 | 11 | — | 0230-area.js |
| drawArea | 16840 | 88 | — | 0230-area.js |
| fmtK | 16929 | 5 | — | 0230-area.js |
| revState | 16935 | 4 | — | 0230-area.js |
| revUndoable | 16939 | 12 | — | 0230-area.js |
| revRestore | 16951 | 7 | — | 0230-area.js |
| revOpen | 16959 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16978 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16979 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16981 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16986 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16998 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17001 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17014 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17029 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17078 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17085 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17092 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17103 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17126 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17147 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17161 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17171 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17175 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17230 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17232 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17378 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17405 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17496 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17642 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17674 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17687 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17703 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17704 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17706 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17718 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17731 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17738 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17742 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17753 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17959 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17976 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18142 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18160 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18163 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18187 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18207 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18214 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18239 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18252 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18318 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18431 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18466 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18479 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18509 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18531 | 1 | — | 0260-volume.js |
| shapeTo3d | 18533 | 7 | — | 0260-volume.js |
| buildVolume3d | 18540 | 143 | — | 0260-volume.js |
| volumeAuto | 18685 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18697 | 6 | — | 0260-volume.js |
| drawSphere | 18705 | 26 | — | 0260-volume.js |
| clearVolume | 18732 | 8 | — | 0260-volume.js |
| setVolumeShade | 18742 | 15 | — | 0260-volume.js |
| solidNow | 18765 | 7 | — | 0260-volume.js |
| showSolidValues | 18772 | 17 | — | 0260-volume.js |
| solidRefresh | 18790 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18795 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18802 | 30 | — | 0260-volume.js |
| volumeSetup | 18833 | 10 | — | 0260-volume.js |
| realRegion | 18853 | 10 | — | 0260-volume.js |
| findRealRegion | 18863 | 58 | — | 0260-volume.js |
| signChanges | 18922 | 9 | — | 0260-volume.js |
| polar | 18931 | 1 | — | 0260-volume.js |
| regionExpr | 18934 | 6 | — | 0260-volume.js |
| regionNumeric | 18942 | 10 | — | 0260-volume.js |
| regionDigits | 18953 | 1 | — | 0260-volume.js |
| regionExact | 18959 | 1 | — | 0260-volume.js |
| regionIntegral | 18962 | 8 | — | 0260-volume.js |
| aboutValue | 18971 | 1 | — | 0260-volume.js |
| computeVolume | 18974 | 32 | — | 0260-volume.js |
| encOffer | 19009 | 9 | — | 0260-volume.js |
| computeSurface | 19020 | 71 | — | 0260-volume.js |
| encD | 19114 | 1 | — | 0260-volume.js |
| encGrid | 19116 | 5 | — | 0260-volume.js |
| encParts | 19122 | 22 | — | 0260-volume.js |
| encEdge | 19146 | 14 | — | 0260-volume.js |
| nearSimples | 19161 | 12 | — | 0260-volume.js |
| nearSimple | 19173 | 1 | — | 0260-volume.js |
| shiftSq | 19175 | 1 | — | 0260-volume.js |
| encValues | 19177 | 1 | — | 0260-volume.js |
| encRound | 19179 | 39 | — | 0260-volume.js |
| encRect | 19220 | 33 | — | 0260-volume.js |
| encSum | 19255 | 28 | — | 0260-volume.js |
| encNumeric | 19285 | 6 | — | 0260-volume.js |
| encText | 19292 | 12 | — | 0260-volume.js |
| encExpr | 19306 | 13 | — | 0260-volume.js |
| encIntegral | 19321 | 20 | — | 0260-volume.js |
| encRegion | 19344 | 34 | — | 0260-volume.js |
| computeEnclosed | 19379 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19469 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19470 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19483 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19495 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19516 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19518 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19618 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19691 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19708 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19708 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19710 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19718 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19733 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19741 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19747 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19782 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19792 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19804 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19888 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19894 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19903 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19982 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19984 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19993 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20018 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20049 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20115 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20135 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20148 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20159 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20160 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20166 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20224 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20225 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20225 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20226 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20227 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20228 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20229 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20266 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20280 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20281 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20287 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20311 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20320 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20355 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20362 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20365 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20372 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20390 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20397 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20425 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20432 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20437 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20438 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20626 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20639 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20689 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20697 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20713 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20747 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20765 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20766 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20773 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20779 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20791 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20796 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20811 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20830 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20851 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20901 | 10 | — | 0290-3d-plot-1.js |
| labText | 20912 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20915 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20916 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20927 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20942 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20947 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20966 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20981 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21010 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21012 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21014 | 1 | — | 0290-3d-plot-1.js |
| digits | 21016 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21026 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21030 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21037 | 29 | — | 0290-3d-plot-1.js |
| digText | 21067 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21076 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21078 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21080 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21084 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21096 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21176 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21185 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21201 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21208 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21381 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21408 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21437 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21458 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21470 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21483 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21496 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21554 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21557 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21586 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21664 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21695 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21736 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21781 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21788 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21794 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21803 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21808 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21814 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21815 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21816 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21820 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21821 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21822 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21830 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21882 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21906 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21963 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21993 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22026 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22050 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22057 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22116 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22123 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22334 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22353 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22396 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22399 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22400 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22402 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22406 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22412 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22527 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22576 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22596 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22731 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22744 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22801 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22922 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23087 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23130 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23331 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23352 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23354 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23365 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23384 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23415 | 1 | — | 0310-3d-plot-3.js |
| pp | 23417 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23420 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23427 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23437 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23444 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23482 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23522 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23530 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23537 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23567 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23569 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23576 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23593 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23607 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23682 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23797 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23867 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23896 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23949 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23974 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24033 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24045 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24297 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24301 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25088 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25101 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25122 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25153 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25373 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25374 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25376 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25385 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25386 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25388 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25391 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25392 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25398 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25409 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25410 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25423 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25456 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25470 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25490 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25513 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25537 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25557 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25574 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25579 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25585 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25599 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25600 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25617 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25643 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25654 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25678 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25691 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25717 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26257 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26263 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26265 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26284 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26342 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26346 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26352 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26360 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26372 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26574 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26636 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26639 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26642 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26643 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26644 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26670 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26677 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26689 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26698 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26718 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26741 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26747 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26751 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26770 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26808 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26852 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26886 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26888 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26889 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26895 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26897 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26909 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26922 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26934 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26945 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26964 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26977 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26999 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27006 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27018 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27023 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27068 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27096 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27111 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27159 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27379 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27404 | 14 | — | 0380-user-definitions.js |
| noteNames | 27419 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27438 | 8 | — | 0380-user-definitions.js |
| noArgument | 27447 | 1 | — | 0380-user-definitions.js |
| savedForm | 27449 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27454 | 30 | — | 0380-user-definitions.js |
| renameDef | 27488 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27499 | 5 | — | 0380-user-definitions.js |
| defsNow | 27505 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27511 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27527 | 1 | — | 0380-user-definitions.js |
| openDefs | 27528 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27683 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27691 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27710 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27738 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27748 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27749 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27758 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27769 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27779 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27823 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27844 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27856 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27869 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27882 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27883 | 28 | — | 0400-history-search-selection.js |
| selKey | 27916 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27917 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27941 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27966 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27974 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28003 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28011 | 12 | — | 0400-history-search-selection.js |
| selMore | 28023 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28096 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28101 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28113 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28114 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28130 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28139 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28169 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28183 | 7 | — | 0410-memory-keys.js |
| showMemory | 28190 | 10 | — | 0410-memory-keys.js |
| memOp | 28206 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28225 | 1 | — | 0410-memory-keys.js |
| memRecall | 28234 | 3 | — | 0410-memory-keys.js |
| memAdd | 28239 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28309 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28315 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28332 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28337 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28354 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28364 | 5 | — | 0420-what-is-new.js |
| CARDS | 28371 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28379 | 5 | — | 0420-what-is-new.js |
| closeNews | 28386 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28387 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28431 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28454 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28455 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28458 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28469 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28471 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28500 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28510 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28515 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28524 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28574 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28576 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28592 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28601 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28610 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28628 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28650 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28668 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28677 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28694 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28697 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28703 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28712 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28722 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28733 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28758 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28762 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28769 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28790 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28791 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28805 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28811 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28817 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28832 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28936 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28943 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28971 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28977 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28986 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28993 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29000 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29002 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29008 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29013 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29018 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29019 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29020 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29029 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29034 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29045 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29052 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29076 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29079 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29096 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29127 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29134 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29137 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29140 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29144 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29155 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29174 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29396 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29414 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29416 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29424 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29427 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29436 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29443 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29450 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29478 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29479 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29483 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29495 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29509 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29571 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29604 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29692 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29705 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29742 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29744 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29746 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29749 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29756 | 1 | — | 0440-everyday-calculations.js |
| grown | 29759 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29761 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29840 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29842 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29881 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29888 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29891 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29900 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29904 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29904 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29906 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29907 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29908 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29910 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29912 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29925 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29929 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29930 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29934 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29993 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30003 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30013 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30111 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30185 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30234 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30311 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30355 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30365 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30424 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30433 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30457 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30460 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30461 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30507 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30526 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30532 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30538 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30585 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30601 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30603 | 5 | — | 0460-statistics-1.js |
| statNum | 30609 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30624 | 5 | — | 0460-statistics-1.js |
| statVal | 30633 | 4 | — | 0460-statistics-1.js |
| statPlain | 30645 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30656 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30668 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30680 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30693 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30700 | 4 | — | 0460-statistics-1.js |
| statMedian | 30710 | 1 | — | 0460-statistics-1.js |
| statSum | 30714 | 5 | — | 0460-statistics-1.js |
| statOne | 30720 | 17 | — | 0460-statistics-1.js |
| allSame | 30740 | 1 | — | 0460-statistics-1.js |
| statLine | 30743 | 17 | — | 0460-statistics-1.js |
| statR2 | 30762 | 10 | — | 0460-statistics-1.js |
| statModels | 30773 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30890 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30904 | 1 | — | 0460-statistics-1.js |
| notePut | 30905 | 1 | — | 0460-statistics-1.js |
| noteSum | 30906 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30907 | 21 | — | 0460-statistics-1.js |
| slipKey | 30956 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30958 | 155 | — | 0460-statistics-1.js |
| importDecode | 31128 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31145 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31166 | 7 | — | 0460-statistics-1.js |
| importParse | 31174 | 33 | — | 0460-statistics-1.js |
| importFailText | 31207 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31218 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31233 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31308 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31332 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31338 | 2 | — | 0460-statistics-1.js |
| noteWord | 31342 | 1 | — | 0460-statistics-1.js |
| noteUses | 31344 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31358 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32036 | 9 | — | 0460-statistics-1.js |
| DISTS | 32046 | 7 | — | 0460-statistics-1.js |
| distCheck | 32055 | 7 | — | 0460-statistics-1.js |
| distPdf | 32063 | 14 | — | 0460-statistics-1.js |
| distMoments | 32098 | 7 | — | 0470-statistics-2.js |
| distRange | 32105 | 8 | — | 0470-statistics-2.js |
| distExpr | 32119 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32136 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32179 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32207 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32223 | 8 | — | 0470-statistics-2.js |
| tickNum | 32231 | 1 | — | 0470-statistics-2.js |
| binStep | 32235 | 10 | — | 0470-statistics-2.js |
| statPoly | 32246 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32267 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32269 | 1 | — | 0470-statistics-2.js |
| statsNow | 32275 | 1 | — | 0470-statistics-2.js |
| statsWith | 32282 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32294 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32317 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32331 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33076 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33080 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33081 | 1 | — | 0470-statistics-2.js |
| unitKind | 33092 | 1 | — | 0470-statistics-2.js |
| convUnits | 33095 | 1 | — | 0470-statistics-2.js |
| unitShort | 33097 | 1 | — | 0470-statistics-2.js |
| unitName | 33099 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33101 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33102 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33104 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33106 | 4 | — | 0470-statistics-2.js |
| plainText | 33116 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33118 | 6 | — | 0470-statistics-2.js |
| currencySign | 33125 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33130 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33132 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33135 | 1 | — | 0470-statistics-2.js |
| unitParts | 33137 | 12 | — | 0470-statistics-2.js |
| unitFind | 33150 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33164 | 33 | — | 0470-statistics-2.js |
| openConverter | 33199 | 5 | — | 0470-statistics-2.js |
| convertPane | 33211 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33218 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33671 | 1 | — | 0480-tools-1.js |
| toolMatches | 33672 | 6 | — | 0480-tools-1.js |
| toolTexts | 33683 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33696 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33705 | 4 | — | 0480-tools-1.js |
| toolMoment | 33714 | 1 | — | 0480-tools-1.js |
| toolCopy | 33715 | 1 | — | 0480-tools-1.js |
| toolKeep | 33716 | 1 | — | 0480-tools-1.js |
| toolMemo | 33718 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33719 | 1 | — | 0480-tools-1.js |
| itApi | 33720 | 8 | — | 0480-tools-1.js |
| loadCAD | 33729 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33735 | 4 | — | 0480-tools-1.js |
| cadApi | 33739 | 12 | — | 0480-tools-1.js |
| openCAD | 33751 | 4 | — | 0480-tools-1.js |
| pickCad | 33757 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33782 | 8 | — | 0480-tools-1.js |
| cadArrived | 33790 | 26 | — | 0480-tools-1.js |
| loadAR | 33817 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33820 | 4 | — | 0480-tools-1.js |
| arApi | 33826 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33833 | 3 | — | 0480-tools-1.js |
| loadTech | 33839 | 4 | — | 0480-tools-1.js |
| jsonOf | 33843 | 1 | — | 0480-tools-1.js |
| techApi | 33844 | 23 | — | 0480-tools-1.js |
| openTech | 33867 | 3 | — | 0480-tools-1.js |
| openToolLine | 33871 | 1 | — | 0480-tools-1.js |
| itKindOf | 33876 | 15 | — | 0480-tools-1.js |
| itWork | 33891 | 4 | — | 0480-tools-1.js |
| itPreview | 33896 | 8 | — | 0480-tools-1.js |
| itCommit | 33905 | 11 | — | 0480-tools-1.js |
| updateItBand | 33919 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33935 | 3 | — | 0480-tools-1.js |
| useTool | 33938 | 11 | — | 0480-tools-1.js |
| toolRow | 33949 | 5 | — | 0480-tools-1.js |
| openTools | 33954 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34020 | 2 | — | 0480-tools-1.js |
| PV | 34023 | 23 | — | 0480-tools-1.js |
| PHYS | 34048 | 144 | — | 0480-tools-1.js |
| sigDigits | 34193 | 8 | — | 0480-tools-1.js |
| sigRound | 34203 | 13 | — | 0480-tools-1.js |
| unitShow | 34217 | 1 | — | 0480-tools-1.js |
| supNum | 34218 | 1 | — | 0480-tools-1.js |
| unitDim | 34221 | 8 | — | 0480-tools-1.js |
| closedExpr | 34232 | 1 | — | 0480-tools-1.js |
| physValue | 34233 | 16 | — | 0480-tools-1.js |
| physParse | 34250 | 6 | — | 0480-tools-1.js |
| physSolve | 34262 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34309 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34506 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34507 | 1 | — | 0480-tools-1.js |
| prRng | 34510 | 5 | — | 0480-tools-1.js |
| prGcd | 34515 | 1 | — | 0480-tools-1.js |
| prQ | 34516 | 1 | — | 0480-tools-1.js |
| prQtext | 34517 | 1 | — | 0480-tools-1.js |
| prPoly | 34520 | 9 | — | 0480-tools-1.js |
| prMake | 34530 | 75 | — | 0480-tools-1.js |
| prSteps | 34606 | 1 | — | 0480-tools-1.js |
| prAsk | 34607 | 6 | — | 0480-tools-1.js |
| prAnswer | 34614 | 8 | — | 0480-tools-1.js |
| prParts | 34623 | 7 | — | 0480-tools-1.js |
| prJudge | 34631 | 23 | — | 0480-tools-1.js |
| prHint | 34655 | 11 | — | 0480-tools-1.js |
| prRedo | 34666 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34667 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34668 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34672 | 2 | — | 0480-tools-1.js |
| prIsIT | 34674 | 1 | — | 0480-tools-1.js |
| prSub | 34675 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34676 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34677 | 76 | — | 0480-tools-1.js |
| prAskIT | 34753 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34779 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34791 | 18 | — | 0480-tools-1.js |
| prHintIT | 34810 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34838 | 32 | — | 0480-tools-1.js |
| itGoName | 34986 | 6 | — | 0490-tools-2.js |
| itGo | 34992 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34997 | 23 | — | 0490-tools-2.js |
| openITIndex | 35020 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35034 | 13 | — | 0490-tools-2.js |
| prPrint | 35047 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35057 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35167 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35251 | 1 | — | 0490-tools-2.js |
| cardOf | 35260 | 1 | — | 0490-tools-2.js |
| levelName | 35261 | 1 | — | 0490-tools-2.js |
| openLearn | 35262 | 30 | — | 0490-tools-2.js |
| cardGraph | 35293 | 37 | — | 0490-tools-2.js |
| cardExample | 35334 | 18 | — | 0490-tools-2.js |
| cardSection | 35352 | 1 | — | 0490-tools-2.js |
| symLearned | 35369 | 1 | — | 0490-tools-2.js |
| symDictInto | 35370 | 25 | — | 0490-tools-2.js |
| symExample | 35399 | 7 | — | 0490-tools-2.js |
| symSlider | 35407 | 28 | — | 0490-tools-2.js |
| openSymCard | 35436 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35463 | 33 | — | 0490-tools-2.js |
| openCard | 35497 | 34 | — | 0490-tools-2.js |
| autoArgs | 35532 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35533 | 27 | — | 0490-tools-2.js |
| keyWhere | 35564 | 8 | — | 0490-tools-2.js |
| howShown | 35572 | 1 | — | 0490-tools-2.js |
| howGo | 35573 | 1 | — | 0490-tools-2.js |
| howRow | 35574 | 9 | — | 0490-tools-2.js |
| cardForLine | 35584 | 24 | — | 0490-tools-2.js |
| cardKeys | 35609 | 1 | — | 0490-tools-2.js |
| cardHow | 35614 | 7 | — | 0490-tools-2.js |
| lsE | 35622 | 1 | — | 0490-tools-2.js |
| lsS | 35623 | 1 | — | 0490-tools-2.js |
| ownText | 35625 | 1 | — | 0490-tools-2.js |
| lessonFill | 35636 | 10 | — | 0490-tools-2.js |
| prHow | 35648 | 1 | — | 0490-tools-2.js |
| unitSheet | 35651 | 10 | — | 0490-tools-2.js |
| newestLine | 35664 | 1 | — | 0490-tools-2.js |
| openToolId | 35665 | 1 | — | 0490-tools-2.js |
| open3dTry | 35666 | 7 | — | 0490-tools-2.js |
| needLine | 35673 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35674 | 36 | — | 0490-tools-2.js |
| openAppCard | 35710 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35729 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35734 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35742 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35754 | 8 | — | 0500-lists.js |
| openLists | 35762 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35786 | 2 | — | 0510-result-actions.js |
| copyActs | 35788 | 1 | — | 0510-result-actions.js |
| valueSheet | 35789 | 6 | — | 0510-result-actions.js |
| resultSheet | 35803 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35816 | 7 | — | 0510-result-actions.js |
| keepResult | 35830 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36005 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36213 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36256 | 1 | — | 0520-settings.js |
| updateChips | 36257 | 12 | — | 0520-settings.js |
| fitBar | 36277 | 6 | — | 0520-settings.js |
| fitEntry | 36302 | 27 | — | 0520-settings.js |
| fieldInSight | 36331 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36341 | 10 | — | 0520-settings.js |
| precisionOther | 36352 | 6 | — | 0520-settings.js |
| cycle | 36358 | 7 | — | 0520-settings.js |
| quickNow | 36369 | 1 | — | 0520-settings.js |
| quickSheet | 36370 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36392 | 6 | — | 0520-settings.js |
| saveSettings | 36403 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36421 | 5 | — | 0530-about.js |
| shareApp | 36427 | 6 | — | 0530-about.js |
| sendFeedback | 36435 | 9 | — | 0530-about.js |
| openAbout | 36444 | 51 | — | 0530-about.js |
| loadLicenses | 36496 | 10 | — | 0530-about.js |
| openLicenses | 36506 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36535 | 1 | — | 0540-pro.js |
| proPrompt | 36541 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36578 | 5 | — | 0540-pro.js |
| openTerms | 36586 | 1 | — | 0540-pro.js |
| cautionLine | 36592 | 4 | — | 0540-pro.js |
| joinSentences | 36597 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36602 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36614 | 1 | — | 0540-pro.js |
| PRO_LINE | 36616 | 24 | — | 0540-pro.js |
| PRO_INFO | 36641 | 32 | — | 0540-pro.js |
| proFeatures | 36677 | 7 | — | 0540-pro.js |
| proIco | 36707 | 6 | — | 0540-pro.js |
| freeFeatures | 36714 | 6 | — | 0540-pro.js |
| openPro | 36720 | 7 | — | 0540-pro.js |
| proStrip | 36731 | 18 | — | 0540-pro.js |
| fillPro | 36749 | 78 | — | 0540-pro.js |
| buyPro | 36827 | 4 | — | 0540-pro.js |
| restorePro | 36831 | 5 | — | 0540-pro.js |
| proChanged | 36837 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36853 | 30 | — | 0550-export.js |
| plainNumber | 36888 | 4 | — | 0550-export.js |
| clearHistImport | 36900 | 4 | histImport | 0550-export.js |
| importHistory | 36904 | 6 | histImport | 0550-export.js |
| csvContext | 36925 | 6 | — | 0550-export.js |
| readContext | 36931 | 13 | — | 0550-export.js |
| mapSnapshot | 36944 | 1 | — | 0550-export.js |
| fitFormOk | 36949 | 1 | — | 0550-export.js |
| histArith | 36950 | 1 | — | 0550-export.js |
| histValueOk | 36951 | 1 | — | 0550-export.js |
| saysExact | 36954 | 1 | — | 0550-export.js |
| keptValueOk | 36955 | 1 | — | 0550-export.js |
| histDec | 36963 | 1 | — | 0550-export.js |
| histKindCell | 36971 | 1 | — | 0550-export.js |
| histValueCell | 36979 | 1 | — | 0550-export.js |
| histSolFits | 36982 | 9 | — | 0550-export.js |
| histValueFits | 36994 | 21 | — | 0550-export.js |
| histToolFromFile | 37019 | 15 | — | 0550-export.js |
| exprForm | 37038 | 1 | — | 0550-export.js |
| histKeyExpr | 37039 | 1 | — | 0550-export.js |
| histFromComma | 37041 | 7 | — | 0550-export.js |
| histFromFile | 37052 | 6 | — | 0550-export.js |
| histExprFromFile | 37061 | 4 | — | 0550-export.js |
| histMinute | 37067 | 1 | — | 0550-export.js |
| histFileSame | 37080 | 23 | — | 0550-export.js |
| histAnswerKey | 37106 | 6 | — | 0550-export.js |
| histSameLine | 37115 | 2 | — | 0550-export.js |
| renumberRead | 37121 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37136 | 6 | — | 0550-export.js |
| parseHistoryFile | 37143 | 94 | — | 0550-export.js |
| histCsvKey | 37262 | 1 | — | 0550-export.js |
| readHistoryFile | 37271 | 85 | histPinned | 0550-export.js |
| historyFileText | 37360 | 1 | — | 0550-export.js |
| exportHistory | 37363 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37394 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37399 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37407 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37417 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37423 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37432 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37450 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37480 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37503 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37510 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37547 | 7 | — | 0570-back-pause.js |
| resetKeys | 37558 | 5 | — | 0570-back-pause.js |
| resetSheet | 37563 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37588 | 12 | — | 0570-back-pause.js |
| undoReady | 37602 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37606 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37608 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37611 | 7 | — | 0570-back-pause.js |
| resetAll | 37618 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37648 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37657 | 23 | — | 0570-back-pause.js |
| defsOf | 37680 | 1 | — | 0570-back-pause.js |
| namesGone | 37682 | 10 | — | 0570-back-pause.js |
| putBackLater | 37695 | 7 | — | 0570-back-pause.js |
| lostSheet | 37704 | 10 | — | 0570-back-pause.js |
| resetUndo | 37714 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37775 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37784 | 4 | — | 0570-back-pause.js |
| plainObj | 37788 | 1 | — | 0570-back-pause.js |
| keptInner | 37790 | 1 | — | 0570-back-pause.js |
| nameOk | 37792 | 1 | — | 0570-back-pause.js |
| textOk | 37793 | 1 | — | 0570-back-pause.js |
| defVarOk | 37794 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37795 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37798 | 2 | — | 0570-back-pause.js |
| backupValue | 37801 | 57 | — | 0570-back-pause.js |
| backupCheck | 37861 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37910 | 4 | — | 0570-back-pause.js |
| utf8Size | 37935 | 10 | — | 0570-back-pause.js |
| megabytes | 37945 | 1 | — | 0570-back-pause.js |
| groupedInt | 37946 | 1 | — | 0570-back-pause.js |
| backupOver | 37948 | 35 | — | 0570-back-pause.js |
| backupData | 37984 | 24 | — | 0570-back-pause.js |
| backupExport | 38008 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38045 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38059 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38077 | 13 | — | 0570-back-pause.js |
| backupArrived | 38091 | 7 | — | 0570-back-pause.js |
| backupSheet | 38099 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38129 | 1 | — | 0570-back-pause.js |
| defineEach | 38131 | 13 | — | 0570-back-pause.js |
| backupApply | 38144 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38195 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38196 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38229 | 3 | — | 0580-boot.js |
| activeSkin | 38232 | 1 | — | 0580-boot.js |
| skinFace | 38234 | 6 | — | 0580-boot.js |
| openSettingAt | 38241 | 8 | — | 0580-boot.js |
| openThemes | 38250 | 5 | — | 0580-boot.js |
| closeSkinTip | 38260 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38261 | 21 | skinTip | 0580-boot.js |
| tellBars | 38285 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38295 | 7 | — | 0580-boot.js |
| addKeyHint | 38303 | 4 | — | 0580-boot.js |
| syncKeyHints | 38307 | 6 | — | 0580-boot.js |
| fitKeyHints | 38315 | 13 | — | 0580-boot.js |
| applyTheme | 38329 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38360 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38385 | 19 | — | 0580-boot.js |
| chooseLanguage | 38407 | 5 | — | 0580-boot.js |
| langAutoLabel | 38413 | 5 | — | 0580-boot.js |
| langAutoNote | 38418 | 1 | — | 0580-boot.js |
| setLanguage | 38419 | 25 | — | 0580-boot.js |
| boot | 38468 | 29 | — | 0580-boot.js |
| startupMark | 38502 | 8 | — | 0580-boot.js |
| startEngine | 38510 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
