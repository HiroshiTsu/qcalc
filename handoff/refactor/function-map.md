# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,695、ページの関数の一番上の関数 1,612、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22827 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30670 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29704 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24214 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5192 | 255 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22571 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25650 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27580 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13452 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34186 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16381 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24866 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21657 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32431 | 193 | tools | 0480-tools-1.js |
| openWhole | 8908 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18975 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31408 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20650 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19741 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16604 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21449 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29304 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11197 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32184 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17167 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25990 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16126 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15879 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14154 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4689 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11358 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27814 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10638 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26160 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8037 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26288 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29577 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12274 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36323 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5169 | 3 | 2 | commit, commitWork |
| stopping | 5169 | 3 | 2 | commit, commitWork |
| skinTip | 36388 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5169 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11731 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12274 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35007 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 44 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3269 | 11 | 1 | startEngine |
| ansNos | 1599 | 9 | 1 | setAnsNos |
| PRO | 1148 | 6 | 1 | proChanged |
| keysFolded | 2256 | 6 | 1 | foldKeys |
| dualKeys | 2212 | 5 | 1 | applyDualKeys |
| histTouching | 1738 | 4 | 1 | histTouchEnd |
| rpnKeys | 2165 | 4 | 1 | buildKeypad |
| digitsSeen | 27017 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34520 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 5169 | 2 | 1 | commitWork |
| flashTimer | 5468 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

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
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 4 | — | 0020-helpers.js |
| copyText | 390 | 4 | — | 0020-helpers.js |
| openUrl | 394 | 4 | — | 0020-helpers.js |
| manualLang | 408 | 1 | — | 0020-helpers.js |
| manualUrl | 409 | 1 | — | 0020-helpers.js |
| manualPdf | 410 | 1 | — | 0020-helpers.js |
| loadManual | 411 | 11 | — | 0020-helpers.js |
| openManualWeb | 423 | 4 | — | 0020-helpers.js |
| openManual | 428 | 13 | — | 0020-helpers.js |
| renderManual | 441 | 32 | — | 0020-helpers.js |
| manualGo | 473 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 573 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| toInternal | 974 | 10 | — | 0050-number-format.js |
| basedPoint | 985 | 1 | — | 0050-number-format.js |
| toDisplay | 987 | 9 | — | 0050-number-format.js |
| mathSource | 1013 | 13 | — | 0050-number-format.js |
| commaMath | 1027 | 17 | — | 0050-number-format.js |
| decSign | 1045 | 1 | — | 0050-number-format.js |
| digitSpaces | 1057 | 23 | — | 0050-number-format.js |
| groupedRun | 1083 | 11 | — | 0050-number-format.js |
| barsProblem | 1097 | 5 | — | 0050-number-format.js |
| formatProblem | 1103 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1149 | 8 | — | 0060-pro.js |
| proOffered | 1157 | 1 | — | 0060-pro.js |
| hasPro | 1158 | 1 | — | 0060-pro.js |
| proGate | 1229 | 6 | — | 0060-pro.js |
| maxPrecision | 1235 | 1 | — | 0060-pro.js |
| try3dLeft | 1245 | 4 | — | 0060-pro.js |
| can3d | 1249 | 1 | — | 0060-pro.js |
| may3d | 1251 | 1 | — | 0060-pro.js |
| open3dOk | 1253 | 6 | — | 0060-pro.js |
| startTry3d | 1259 | 6 | — | 0060-pro.js |
| endTry3d | 1266 | 7 | — | 0060-pro.js |
| showTry3d | 1273 | 1 | — | 0060-pro.js |
| trycadLeft | 1278 | 1 | — | 0060-pro.js |
| trycadMark | 1282 | 1 | — | 0060-pro.js |
| trycadWasOn | 1283 | 1 | — | 0060-pro.js |
| cadOk | 1284 | 12 | — | 0060-pro.js |
| endTrycad | 1296 | 6 | — | 0060-pro.js |
| left3d | 1304 | 6 | — | 0060-pro.js |
| reviewApi | 1334 | 4 | — | 0060-pro.js |
| reviewRec | 1338 | 1 | — | 0060-pro.js |
| installTime | 1346 | 6 | — | 0060-pro.js |
| reviewWhy | 1353 | 22 | — | 0060-pro.js |
| reviewMoment | 1376 | 6 | — | 0060-pro.js |
| askReview | 1382 | 6 | — | 0060-pro.js |
| reviewNote | 1388 | 1 | — | 0060-pro.js |
| noteUse | 1394 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1399 | 9 | — | 0060-pro.js |
| reviewDone | 1409 | 7 | — | 0060-pro.js |
| decimalsOnly | 1423 | 1 | — | 0060-pro.js |
| optsFor | 1424 | 4 | — | 0060-pro.js |
| addNotes | 1431 | 4 | — | 0060-pro.js |
| exactBeside | 1438 | 4 | — | 0060-pro.js |
| plainerForms | 1442 | 17 | — | 0060-pro.js |
| engineOpts | 1459 | 7 | — | 0060-pro.js |
| timeLimit | 1489 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1507 | 14 | — | 0070-history.js |
| histLineCheck | 1547 | 16 | — | 0070-history.js |
| validAnsNo | 1563 | 1 | — | 0070-history.js |
| histNoOf | 1581 | 1 | — | 0070-history.js |
| numberLines | 1584 | 6 | histNo | 0070-history.js |
| ansSkip | 1598 | 1 | — | 0070-history.js |
| setAnsNos | 1607 | 4 | ansNos | 0070-history.js |
| ansOf | 1613 | 13 | — | 0070-history.js |
| ansFollowHistory | 1628 | 12 | — | 0070-history.js |
| ansNowIndex | 1641 | 6 | — | 0070-history.js |
| ansNowAt | 1648 | 6 | — | 0070-history.js |
| toAsk | 1669 | 1 | — | 0070-history.js |
| askUses | 1670 | 16 | — | 0070-history.js |
| saveHistoryNow | 1687 | 1 | — | 0070-history.js |
| trimHistory | 1690 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1749 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1755 | 1 | — | 0080-elements-1.js |
| histUser | 1756 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1757 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1783 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1798 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1809 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1831 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1837 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1856 | 1 | — | 0080-elements-1.js |
| pinchApply | 1859 | 9 | — | 0080-elements-1.js |
| freezeLong | 1872 | 9 | — | 0080-elements-1.js |
| thawLong | 1881 | 1 | — | 0080-elements-1.js |
| bindPinch | 1882 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1992 | 1 | — | 0080-elements-1.js |
| makeKey | 2031 | 44 | — | 0080-elements-1.js |
| bindPress | 2078 | 26 | — | 0080-elements-1.js |
| openVarPop | 2107 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2121 | 1 | — | 0080-elements-1.js |
| symPage | 2125 | 23 | — | 0080-elements-1.js |
| symFields | 2149 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2166 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2214 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2237 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2238 | 12 | — | 0080-elements-1.js |
| foldKeys | 2257 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2273 | 35 | — | 0080-elements-1.js |
| setPage | 2308 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2321 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2334 | 9 | — | 0080-elements-1.js |
| progOn | 2354 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2355 | 4 | — | 0080-elements-1.js |
| progType | 2360 | 7 | — | 0080-elements-1.js |
| progInt | 2368 | 5 | — | 0080-elements-1.js |
| progParts | 2373 | 11 | — | 0080-elements-1.js |
| progBand | 2385 | 10 | progEl | 0080-elements-1.js |
| progSave | 2395 | 1 | — | 0080-elements-1.js |
| rpnClean | 2411 | 10 | — | 0080-elements-1.js |
| rpnItem | 2422 | 8 | — | 0080-elements-1.js |
| rpnLine | 2431 | 1 | — | 0080-elements-1.js |
| rpnFill | 2433 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2440 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2447 | 1 | — | 0080-elements-1.js |
| rpnSave | 2449 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2450 | 1 | — | 0080-elements-1.js |
| rpnKey | 2454 | 7 | — | 0080-elements-1.js |
| rpnArg | 2464 | 14 | — | 0080-elements-1.js |
| rpnWork | 2481 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2491 | 1 | — | 0080-elements-1.js |
| rpnTake | 2492 | 15 | — | 0080-elements-1.js |
| rpnOp | 2507 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2532 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2543 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2554 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2560 | 7 | — | 0080-elements-1.js |
| rpnShown | 2571 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2584 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2615 | 6 | — | 0080-elements-1.js |
| progRefresh | 2622 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2627 | 37 | — | 0080-elements-1.js |
| offerUndo | 2673 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2678 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2696 | 8 | — | 0080-elements-1.js |
| tgt | 2708 | 1 | — | 0080-elements-1.js |
| targetChanged | 2709 | 1 | — | 0080-elements-1.js |
| boxSelected | 2711 | 1 | — | 0080-elements-1.js |
| insert | 2712 | 32 | — | 0080-elements-1.js |
| naturalKey | 2749 | 17 | — | 0080-elements-1.js |
| naturalMove | 2768 | 11 | — | 0080-elements-1.js |
| mlOn | 2786 | 1 | — | 0080-elements-1.js |
| mlSetup | 2797 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2826 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2828 | 1 | — | 0080-elements-1.js |
| mlFromField | 2831 | 12 | — | 0080-elements-1.js |
| mlChanged | 2844 | 12 | — | 0080-elements-1.js |
| mlWords | 2857 | 5 | — | 0080-elements-1.js |
| mlTeX | 2867 | 15 | — | 0080-elements-1.js |
| mlInsert | 2883 | 11 | — | 0080-elements-1.js |
| mlAction | 2895 | 9 | — | 0080-elements-1.js |
| action | 2904 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2994 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3112 | 14 | — | 0080-elements-1.js |
| autosize | 3126 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3148 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3155 | 15 | — | 0080-elements-1.js |
| revealX | 3170 | 15 | — | 0080-elements-1.js |
| focusExpr | 3185 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3203 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3236 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3252 | 7 | — | 0090-elements-2.js |
| normalizeField | 3259 | 7 | — | 0090-elements-2.js |
| noteField | 3276 | 9 | — | 0090-elements-2.js |
| stepField | 3285 | 13 | — | 0090-elements-2.js |
| syncTyping | 3300 | 1 | — | 0090-elements-2.js |
| exprChanged | 3301 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3322 | 1 | — | 0090-elements-2.js |
| asRead | 3323 | 1 | — | 0090-elements-2.js |
| treeProblem | 3325 | 16 | — | 0090-elements-2.js |
| isOpen | 3342 | 1 | — | 0090-elements-2.js |
| updateMathView | 3346 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3376 | 8 | — | 0090-elements-2.js |
| mathMarks | 3387 | 9 | — | 0090-elements-2.js |
| naturalSource | 3399 | 8 | — | 0090-elements-2.js |
| revealAt | 3407 | 10 | — | 0090-elements-2.js |
| revealIn | 3418 | 5 | — | 0090-elements-2.js |
| inputNotes | 3455 | 74 | — | 0090-elements-2.js |
| withNotes | 3531 | 10 | — | 0090-elements-2.js |
| previewFor | 3543 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3568 | 9 | — | 0090-elements-2.js |
| previewRefs | 3580 | 9 | — | 0090-elements-2.js |
| runPreview | 3589 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3626 | 16 | — | 0090-elements-2.js |
| shownText | 3643 | 6 | — | 0090-elements-2.js |
| displayResult | 3649 | 6 | — | 0090-elements-2.js |
| copyResultText | 3657 | 5 | — | 0090-elements-2.js |
| latexOf | 3665 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3699 | 20 | — | 0090-elements-2.js |
| ungroupText | 3721 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3727 | 4 | — | 0090-elements-2.js |
| resultText | 3731 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3742 | 40 | — | 0090-elements-2.js |
| supText | 3795 | 1 | — | 0090-elements-2.js |
| topApprox | 3797 | 13 | — | 0090-elements-2.js |
| resultLines | 3811 | 7 | — | 0090-elements-2.js |
| hasUnits | 3819 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3825 | 7 | — | 0090-elements-2.js |
| numberNodes | 3835 | 41 | — | 0090-elements-2.js |
| plainInto | 3877 | 14 | — | 0090-elements-2.js |
| groupText | 3897 | 14 | — | 0090-elements-2.js |
| mathWords | 3915 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3979 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4010 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4047 | 7 | — | 0090-elements-2.js |
| showResult | 4054 | 20 | — | 0090-elements-2.js |
| showReply | 4074 | 1 | — | 0090-elements-2.js |
| fitLines | 4077 | 27 | — | 0090-elements-2.js |
| isMathWord | 4107 | 1 | — | 0090-elements-2.js |
| mathResult | 4110 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4250 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4251 | 6 | — | 0090-elements-2.js |
| localMessage | 4257 | 13 | — | 0090-elements-2.js |
| sayable | 4278 | 1 | — | 0090-elements-2.js |
| POLE | 4279 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4280 | 1 | — | 0090-elements-2.js |
| typedCall | 4282 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4286 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4297 | 1 | — | 0100-giac-1.js |
| casKind | 4301 | 4 | — | 0100-giac-1.js |
| lateReply | 4305 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4307 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4318 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4319 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4329 | 7 | — | 0100-giac-1.js |
| casHint | 4337 | 13 | — | 0100-giac-1.js |
| casLoad | 4353 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4357 | 9 | — | 0100-giac-1.js |
| casFailText | 4368 | 1 | — | 0100-giac-1.js |
| casPlain | 4375 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4376 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4381 | 6 | — | 0100-giac-1.js |
| casSame | 4389 | 5 | — | 0100-giac-1.js |
| casNum | 4410 | 7 | — | 0100-giac-1.js |
| casClose | 4419 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4423 | 1 | — | 0100-giac-1.js |
| listOf | 4424 | 1 | — | 0100-giac-1.js |
| casCheck | 4425 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4532 | 4 | — | 0100-giac-1.js |
| casDefinite | 4541 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4593 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4623 | 21 | — | 0100-giac-1.js |
| topSplit | 4645 | 9 | — | 0100-giac-1.js |
| casAngled | 4659 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4665 | 12 | — | 0100-giac-1.js |
| casSigned | 4680 | 9 | — | 0100-giac-1.js |
| casTry | 4689 | 133 | casUsed | 0100-giac-1.js |
| withGiac | 4827 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4848 | 64 | — | 0100-giac-1.js |
| whyNone | 4913 | 6 | — | 0100-giac-1.js |
| topArgs | 4920 | 10 | — | 0100-giac-1.js |
| orderNote | 4932 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4935 | 1 | — | 0100-giac-1.js |
| engineForm | 4936 | 1 | — | 0100-giac-1.js |
| exactAgain | 4947 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4958 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4996 | 15 | — | 0100-giac-1.js |
| quantityName | 5011 | 1 | — | 0100-giac-1.js |
| dimText | 5013 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5025 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5030 | 25 | — | 0100-giac-1.js |
| showPreview | 5063 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5075 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5076 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5077 | 36 | — | 0100-giac-1.js |
| inchHint | 5116 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5127 | 1 | — | 0100-giac-1.js |
| symbolNote | 5130 | 20 | — | 0100-giac-1.js |
| inchNote | 5150 | 11 | — | 0100-giac-1.js |
| cutMessage | 5162 | 6 | — | 0100-giac-1.js |
| commit | 5180 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5192 | 255 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5462 | 1 | — | 0100-giac-1.js |
| keptStale | 5463 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5465 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5469 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5476 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5522 | 19 | — | 0100-giac-1.js |
| releaseKept | 5543 | 31 | kept | 0100-giac-1.js |
| keptCut | 5580 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5631 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5655 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5665 | 16 | — | 0100-giac-1.js |
| definitionMade | 5681 | 24 | — | 0100-giac-1.js |
| setInput | 5705 | 11 | — | 0100-giac-1.js |
| hasAns | 5722 | 1 | — | 0110-giac-2.js |
| ansResolved | 5723 | 14 | — | 0110-giac-2.js |
| ansAgain | 5742 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5766 | 7 | — | 0110-giac-2.js |
| announce | 5798 | 7 | — | 0110-giac-2.js |
| formBoxes | 5831 | 1 | — | 0110-giac-2.js |
| cfRow | 5833 | 1 | — | 0110-giac-2.js |
| cfCol | 5834 | 1 | — | 0110-giac-2.js |
| cfOp | 5835 | 1 | — | 0110-giac-2.js |
| cfBig | 5836 | 1 | — | 0110-giac-2.js |
| cfT | 5837 | 1 | — | 0110-giac-2.js |
| cfLbl | 5838 | 1 | — | 0110-giac-2.js |
| textWidth | 5938 | 1 | — | 0110-giac-2.js |
| cfTeX | 5940 | 1 | — | 0110-giac-2.js |
| renderTeX | 5941 | 4 | — | 0110-giac-2.js |
| scanBox | 5949 | 11 | — | 0110-giac-2.js |
| boxText | 5961 | 5 | — | 0110-giac-2.js |
| isName | 5966 | 1 | — | 0110-giac-2.js |
| asUnknown | 5969 | 5 | — | 0110-giac-2.js |
| formUnknown | 5977 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5979 | 9 | — | 0110-giac-2.js |
| formVar | 5989 | 5 | — | 0110-giac-2.js |
| formValue | 5994 | 10 | — | 0110-giac-2.js |
| eqNames | 6005 | 4 | — | 0110-giac-2.js |
| countEq | 6009 | 1 | — | 0110-giac-2.js |
| formProblems | 6011 | 36 | — | 0110-giac-2.js |
| formMissing | 6048 | 9 | — | 0110-giac-2.js |
| openForm | 6058 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6181 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6243 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6267 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6317 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6321 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6356 | 7 | — | 0110-giac-2.js |
| showCellPos | 6363 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6368 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6396 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6406 | 1 | — | 0110-giac-2.js |
| buildEquations | 6407 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6441 | 2 | — | 0110-giac-2.js |
| removeEquation | 6443 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6454 | 6 | — | 0110-giac-2.js |
| eqSide | 6461 | 5 | — | 0110-giac-2.js |
| solveExpr | 6466 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6480 | 4 | — | 0110-giac-2.js |
| closeForm | 6484 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6496 | 4 | — | 0110-giac-2.js |
| focusBox | 6503 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6512 | 11 | — | 0110-giac-2.js |
| formEnter | 6526 | 17 | — | 0110-giac-2.js |
| formChanged | 6543 | 68 | — | 0110-giac-2.js |
| revealResult | 6615 | 14 | — | 0110-giac-2.js |
| formInsert | 6630 | 17 | — | 0110-giac-2.js |
| formCalculate | 6647 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6680 | 8 | — | 0110-giac-2.js |
| formRestore | 6688 | 8 | — | 0110-giac-2.js |
| formRemember | 6697 | 19 | — | 0110-giac-2.js |
| keepDraft | 6719 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6724 | 5 | — | 0110-giac-2.js |
| formStep | 6730 | 14 | — | 0110-giac-2.js |
| formClear | 6744 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6755 | 23 | — | 0110-giac-2.js |
| matrixCells | 6779 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6789 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6802 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6819 | 11 | — | 0110-giac-2.js |
| pasteValue | 6832 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6840 | 10 | — | 0110-giac-2.js |
| pastedValues | 6851 | 12 | — | 0110-giac-2.js |
| pasteText | 6865 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6871 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6938 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6947 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6976 | 27 | — | 0110-giac-2.js |
| parseBlock | 7003 | 17 | — | 0110-giac-2.js |
| formPaste | 7020 | 42 | — | 0110-giac-2.js |
| splitTop | 7064 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7075 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7118 | 9 | — | 0110-giac-2.js |
| hasX | 7133 | 1 | — | 0110-giac-2.js |
| r6 | 7134 | 1 | — | 0110-giac-2.js |
| eqVars | 7135 | 4 | — | 0110-giac-2.js |
| formGraphable | 7139 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7159 | 12 | — | 0110-giac-2.js |
| around | 7171 | 1 | — | 0110-giac-2.js |
| pairText | 7172 | 1 | — | 0110-giac-2.js |
| formGraph | 7173 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7257 | 11 | — | 0120-giac-3.js |
| plotSystem | 7269 | 15 | — | 0120-giac-3.js |
| matrixRows | 7295 | 15 | — | 0120-giac-3.js |
| graphRoute | 7310 | 32 | — | 0120-giac-3.js |
| graphOf | 7342 | 23 | — | 0120-giac-3.js |
| graphLabel | 7366 | 2 | — | 0120-giac-3.js |
| plottable | 7373 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7382 | 1 | — | 0120-giac-3.js |
| beforeClose | 7384 | 4 | — | 0120-giac-3.js |
| selectBox | 7390 | 17 | — | 0120-giac-3.js |
| firstPart | 7409 | 1 | — | 0120-giac-3.js |
| referenceParts | 7423 | 1 | — | 0120-giac-3.js |
| referenceText | 7424 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7425 | 1 | — | 0120-giac-3.js |
| lineRefs | 7427 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7428 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7455 | 20 | — | 0120-giac-3.js |
| putAns | 7478 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7489 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7491 | 1 | — | 0120-giac-3.js |
| rowValue | 7522 | 8 | — | 0120-giac-3.js |
| insertText | 7533 | 1 | — | 0120-giac-3.js |
| wrapValue | 7534 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7537 | 7 | — | 0120-giac-3.js |
| roundHowText | 7545 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7551 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7557 | 1 | — | 0120-giac-3.js |
| sureZeros | 7562 | 5 | — | 0120-giac-3.js |
| farFrom | 7568 | 8 | — | 0120-giac-3.js |
| halfUlp | 7577 | 1 | — | 0120-giac-3.js |
| keptValue | 7585 | 7 | — | 0120-giac-3.js |
| applyUnc | 7594 | 1 | — | 0120-giac-3.js |
| settlePM | 7599 | 1 | — | 0120-giac-3.js |
| settleUnc | 7604 | 22 | — | 0120-giac-3.js |
| pmRight | 7643 | 1 | — | 0120-giac-3.js |
| lossKind | 7644 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7659 | 1 | — | 0120-giac-3.js |
| lossFound | 7662 | 18 | — | 0120-giac-3.js |
| settleLoss | 7682 | 34 | — | 0120-giac-3.js |
| lossPreview | 7718 | 6 | — | 0120-giac-3.js |
| decParts | 7726 | 1 | — | 0120-giac-3.js |
| sigDigits | 7728 | 1 | — | 0120-giac-3.js |
| roundSig | 7730 | 1 | — | 0120-giac-3.js |
| decAgree | 7732 | 1 | — | 0120-giac-3.js |
| curPrecision | 7734 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7738 | 1 | — | 0120-giac-3.js |
| ansBack | 7754 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7772 | 1 | — | 0120-giac-3.js |
| bigGet | 7778 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7781 | 1 | — | 0120-giac-3.js |
| bigTried | 7782 | 1 | — | 0120-giac-3.js |
| hpGet | 7783 | 1 | — | 0120-giac-3.js |
| selUnc | 7787 | 5 | — | 0120-giac-3.js |
| lineUsable | 7793 | 1 | — | 0120-giac-3.js |
| refApprox | 7795 | 6 | — | 0120-giac-3.js |
| refineRefs | 7805 | 36 | — | 0120-giac-3.js |
| askExact | 7847 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7855 | 10 | — | 0120-giac-3.js |
| knowSure | 7867 | 26 | — | 0120-giac-3.js |
| sureRefs | 7894 | 1 | — | 0120-giac-3.js |
| lineAgain | 7900 | 1 | — | 0120-giac-3.js |
| ungrouped | 7901 | 1 | — | 0120-giac-3.js |
| bigExact | 7902 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7943 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7955 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7961 | 4 | — | 0120-giac-3.js |
| insertResult | 7966 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8004 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8013 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8015 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8021 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8022 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8030 | 1 | — | 0120-giac-3.js |
| renderHistory | 8038 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8077 | 4 | — | 0120-giac-3.js |
| drawOlder | 8081 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8096 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8100 | 12 | — | 0120-giac-3.js |
| historyItem | 8113 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8176 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8202 | 16 | — | 0120-giac-3.js |
| oneItems | 8224 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8225 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8226 | 11 | — | 0120-giac-3.js |
| oneLines | 8237 | 14 | — | 0120-giac-3.js |
| edgeFade | 8253 | 6 | — | 0120-giac-3.js |
| fadeSel | 8263 | 1 | — | 0120-giac-3.js |
| fadesIn | 8264 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8277 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8286 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8312 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8363 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8364 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8372 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8406 | 93 | — | 0120-giac-3.js |
| functionOfX | 8502 | 8 | — | 0120-giac-3.js |
| outerParens | 8511 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8530 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8589 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8599 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8609 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8622 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8626 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8638 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8640 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8653 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8656 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8676 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8682 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8683 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8690 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8720 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8721 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8725 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8743 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8861 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8908 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9094 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9156 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9188 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9209 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10323 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10337 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10346 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10347 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10368 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10369 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10381 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10391 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10453 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10493 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10622 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10664 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10671 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10672 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10684 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10685 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10686 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10687 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10693 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10719 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10727 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10793 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10835 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10844 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10853 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10862 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10872 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10886 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10902 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10907 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10919 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10920 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10922 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10925 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10931 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10943 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10944 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10946 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10953 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10971 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10982 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10987 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11001 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11016 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11030 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11031 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11033 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11076 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11094 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11102 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11123 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11124 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11136 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11149 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11183 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11197 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11350 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11359 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11377 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11386 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11407 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11413 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11434 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11440 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11450 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11465 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11497 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11502 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11541 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11570 | 17 | — | 0150-a-line-of-the.js |
| panel | 11589 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11634 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11703 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11711 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11732 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11737 | 14 | — | 0160-examples.js |
| runStarter | 11751 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11761 | 1 | — | 0160-examples.js |
| useExample | 11903 | 5 | — | 0160-examples.js |
| openExamples | 11908 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11942 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11977 | 7 | — | 0170-catalogs.js |
| catName | 12021 | 1 | — | 0170-catalogs.js |
| openCatalog | 12140 | 73 | — | 0170-catalogs.js |
| catalogRow | 12213 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12247 | 11 | — | 0170-catalogs.js |
| useItem | 12258 | 5 | — | 0170-catalogs.js |
| unitText | 12300 | 5 | — | 0170-catalogs.js |
| loadSugData | 12305 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12312 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12340 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12356 | 15 | — | 0170-catalogs.js |
| unitsIn | 12373 | 14 | — | 0170-catalogs.js |
| unitNote | 12387 | 1 | — | 0170-catalogs.js |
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
| boxKind | 12800 | 1 | — | 0180-plot.js |
| tRange | 12802 | 1 | — | 0180-plot.js |
| sampleCurve | 12804 | 27 | — | 0180-plot.js |
| marchCells | 12833 | 48 | — | 0180-plot.js |
| gridAxis | 12881 | 1 | — | 0180-plot.js |
| computeImplicit | 12883 | 50 | — | 0180-plot.js |
| implicitWindow | 12934 | 8 | — | 0180-plot.js |
| shownExpr | 12945 | 1 | — | 0180-plot.js |
| setItems | 12946 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12986 | 1 | — | 0190-sliders.js |
| sliderLetters | 12988 | 10 | — | 0190-sliders.js |
| withSliders | 12999 | 7 | — | 0190-sliders.js |
| sliderOf | 13009 | 9 | — | 0190-sliders.js |
| sliderSet | 13018 | 5 | — | 0190-sliders.js |
| sliderValues | 13023 | 5 | — | 0190-sliders.js |
| sliderShown | 13028 | 1 | — | 0190-sliders.js |
| sliderBox | 13031 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13159 | 22 | — | 0190-sliders.js |
| sliderGif | 13183 | 39 | — | 0190-sliders.js |
| frameWithBand | 13223 | 12 | — | 0190-sliders.js |
| closedCurve | 13237 | 6 | — | 0190-sliders.js |
| selfCrossings | 13249 | 35 | — | 0190-sliders.js |
| crossesItself | 13284 | 38 | — | 0190-sliders.js |
| overlapShare | 13325 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13361 | 1 | — | 0190-sliders.js |
| curveValue | 13362 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13378 | 23 | — | 0190-sliders.js |
| computeCurves | 13401 | 12 | — | 0190-sliders.js |
| curvesBox | 13414 | 8 | — | 0190-sliders.js |
| drawCurves | 13422 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13442 | 10 | — | 0190-sliders.js |
| openPlot | 13452 | 207 | — | 0190-sliders.js |
| openPlotWith | 13667 | 30 | — | 0190-sliders.js |
| askEngine | 13702 | 4 | — | 0190-sliders.js |
| askNumber | 13711 | 4 | — | 0190-sliders.js |
| askText | 13717 | 1 | — | 0190-sliders.js |
| withoutC | 13721 | 8 | — | 0190-sliders.js |
| applyPending | 13730 | 45 | — | 0190-sliders.js |
| compute | 13775 | 98 | — | 0190-sliders.js |
| autoView | 13873 | 50 | — | 0190-sliders.js |
| ctlRoom | 13924 | 4 | — | 0190-sliders.js |
| withoutRoom | 13929 | 5 | — | 0190-sliders.js |
| gifRoom | 13935 | 5 | — | 0190-sliders.js |
| niceStep | 13940 | 6 | — | 0190-sliders.js |
| engineNum | 13947 | 3 | — | 0190-sliders.js |
| fmt | 13951 | 7 | — | 0190-sliders.js |
| gridValues | 13960 | 8 | — | 0190-sliders.js |
| viewOk | 13969 | 4 | — | 0190-sliders.js |
| draw | 13973 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14084 | 27 | — | 0190-sliders.js |
| shortValue | 14113 | 10 | — | 0190-sliders.js |
| zoom | 14123 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14154 | 134 | — | 0190-sliders.js |
| showPoint | 14288 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14314 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14362 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14363 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14368 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14384 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14388 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14389 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14404 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14433 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14443 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14464 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14516 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14523 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14527 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14538 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14549 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14559 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14585 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14601 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14622 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14629 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14636 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14655 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14675 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14688 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14715 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14717 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14722 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14735 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14743 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14745 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14765 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14788 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14794 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14801 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14820 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14851 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14863 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14876 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14878 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14883 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14889 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14890 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14892 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14893 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14900 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14911 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14939 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15007 | 62 | — | 0230-area.js |
| syncAreaBox | 15070 | 8 | — | 0230-area.js |
| setAreaOpen | 15080 | 11 | — | 0230-area.js |
| revToggled | 15093 | 11 | — | 0230-area.js |
| revFailed | 15112 | 6 | — | 0230-area.js |
| revLit | 15118 | 1 | — | 0230-area.js |
| revTo3d | 15119 | 25 | — | 0230-area.js |
| revHint | 15146 | 13 | — | 0230-area.js |
| revReady | 15161 | 7 | — | 0230-area.js |
| buildShapes | 15172 | 27 | — | 0230-area.js |
| buildShapes2d | 15199 | 1 | — | 0230-area.js |
| drawShape2d | 15202 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15214 | 23 | — | 0230-area.js |
| areaG | 15237 | 1 | — | 0230-area.js |
| areaTyped | 15241 | 1 | — | 0230-area.js |
| areaPairChanged | 15242 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15314 | 16 | — | 0230-area.js |
| findCrossings | 15334 | 35 | — | 0230-area.js |
| crossingsOver | 15372 | 12 | — | 0230-area.js |
| niceNumber | 15386 | 14 | — | 0230-area.js |
| short | 15400 | 1 | — | 0230-area.js |
| numberPart | 15402 | 4 | — | 0230-area.js |
| splitRoots | 15407 | 8 | — | 0230-area.js |
| computeArea | 15418 | 11 | — | 0230-area.js |
| areaNotDrawn | 15430 | 10 | — | 0230-area.js |
| areaKey | 15441 | 4 | — | 0230-area.js |
| showAreaMode | 15445 | 7 | — | 0230-area.js |
| setAreaMode | 15452 | 11 | — | 0230-area.js |
| revealArea | 15464 | 9 | — | 0230-area.js |
| computeAreaOnly | 15474 | 75 | — | 0230-area.js |
| seriesY | 15551 | 11 | — | 0230-area.js |
| drawArea | 15562 | 88 | — | 0230-area.js |
| fmtK | 15651 | 5 | — | 0230-area.js |
| revState | 15657 | 4 | — | 0230-area.js |
| revUndoable | 15661 | 12 | — | 0230-area.js |
| revRestore | 15673 | 7 | — | 0230-area.js |
| revOpen | 15681 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15700 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15701 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15703 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15708 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15720 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15723 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15738 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15772 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15779 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15787 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15808 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15818 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15822 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15877 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15879 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16017 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16044 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16126 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16270 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16302 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16315 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16331 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16332 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16334 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16346 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16359 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16366 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16370 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16381 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16587 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16604 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16769 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16787 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16790 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16814 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16834 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16841 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16866 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16879 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16945 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17058 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17093 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17106 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17136 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17158 | 1 | — | 0260-volume.js |
| shapeTo3d | 17160 | 7 | — | 0260-volume.js |
| buildVolume3d | 17167 | 143 | — | 0260-volume.js |
| volumeAuto | 17312 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17324 | 6 | — | 0260-volume.js |
| drawSphere | 17332 | 26 | — | 0260-volume.js |
| clearVolume | 17359 | 8 | — | 0260-volume.js |
| setVolumeShade | 17369 | 15 | — | 0260-volume.js |
| solidNow | 17392 | 7 | — | 0260-volume.js |
| showSolidValues | 17399 | 17 | — | 0260-volume.js |
| solidRefresh | 17417 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17422 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17429 | 30 | — | 0260-volume.js |
| volumeSetup | 17460 | 10 | — | 0260-volume.js |
| realRegion | 17480 | 10 | — | 0260-volume.js |
| findRealRegion | 17490 | 58 | — | 0260-volume.js |
| signChanges | 17549 | 9 | — | 0260-volume.js |
| polar | 17558 | 1 | — | 0260-volume.js |
| regionExpr | 17561 | 6 | — | 0260-volume.js |
| regionNumeric | 17569 | 10 | — | 0260-volume.js |
| regionDigits | 17580 | 1 | — | 0260-volume.js |
| regionExact | 17586 | 1 | — | 0260-volume.js |
| regionIntegral | 17589 | 9 | — | 0260-volume.js |
| aboutValue | 17599 | 1 | — | 0260-volume.js |
| computeVolume | 17602 | 32 | — | 0260-volume.js |
| encOffer | 17637 | 9 | — | 0260-volume.js |
| computeSurface | 17648 | 64 | — | 0260-volume.js |
| encD | 17735 | 1 | — | 0260-volume.js |
| encGrid | 17737 | 5 | — | 0260-volume.js |
| encParts | 17743 | 22 | — | 0260-volume.js |
| encEdge | 17767 | 14 | — | 0260-volume.js |
| nearSimples | 17782 | 12 | — | 0260-volume.js |
| nearSimple | 17794 | 1 | — | 0260-volume.js |
| shiftSq | 17796 | 1 | — | 0260-volume.js |
| encValues | 17798 | 1 | — | 0260-volume.js |
| encRound | 17800 | 39 | — | 0260-volume.js |
| encRect | 17841 | 33 | — | 0260-volume.js |
| encSum | 17876 | 28 | — | 0260-volume.js |
| encNumeric | 17906 | 6 | — | 0260-volume.js |
| encText | 17913 | 12 | — | 0260-volume.js |
| encExpr | 17927 | 13 | — | 0260-volume.js |
| encIntegral | 17942 | 20 | — | 0260-volume.js |
| encRegion | 17965 | 34 | — | 0260-volume.js |
| computeEnclosed | 18000 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18090 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18091 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18104 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18116 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18137 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18139 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18239 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18312 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18329 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18329 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18331 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18338 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18353 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18361 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18367 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18401 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18411 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18423 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18507 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18513 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18522 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18594 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18596 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18605 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18630 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18661 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18727 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18747 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18760 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18771 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18772 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18778 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18828 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18829 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18835 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18859 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18868 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18899 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18906 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18909 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18916 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18934 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18938 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18962 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18969 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18974 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18975 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19159 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19172 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19222 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19230 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19246 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19280 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19298 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19299 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19306 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19312 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19324 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19329 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19344 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19363 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19384 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19434 | 10 | — | 0290-3d-plot-1.js |
| labText | 19445 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19448 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19449 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19460 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19475 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19480 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19499 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19514 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19543 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19545 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19547 | 1 | — | 0290-3d-plot-1.js |
| digits | 19549 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19559 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19563 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19570 | 29 | — | 0290-3d-plot-1.js |
| digText | 19600 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19609 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19611 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19613 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19617 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19629 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19709 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19718 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19734 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19741 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19914 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19941 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19970 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19991 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20003 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20016 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20029 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20087 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20090 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20119 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20197 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20228 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20269 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20314 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20321 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20327 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20336 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20341 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20347 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20348 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20349 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20353 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20354 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20355 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20363 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20415 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20439 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20496 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20526 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20557 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20581 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20588 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20643 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20650 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20861 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20880 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20923 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20926 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20927 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20929 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20933 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20939 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21054 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21103 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21123 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21258 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21271 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21328 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21449 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21614 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21657 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21857 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21878 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21880 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21891 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21910 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21941 | 1 | — | 0310-3d-plot-3.js |
| pp | 21943 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21946 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21953 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21963 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21970 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22008 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22048 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22056 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22063 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22093 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22095 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22102 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22119 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22133 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22208 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22323 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22393 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22422 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22475 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22500 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22559 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22571 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22823 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22827 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23610 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23623 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23644 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23675 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23895 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23896 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23898 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23907 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23908 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23913 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23914 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23920 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23931 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23932 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23945 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23978 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23992 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24012 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24035 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24059 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24080 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24095 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24115 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24141 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24151 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24175 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24188 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24214 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24751 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24757 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24759 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24778 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24836 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24840 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24846 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24854 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24866 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25070 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25073 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25076 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25077 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25078 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25104 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25111 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25123 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25132 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25152 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25175 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25181 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25185 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25204 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25242 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25286 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25320 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25323 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25329 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25331 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25343 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25356 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25368 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25379 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25398 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25411 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25433 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25440 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25452 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25457 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25502 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25530 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25545 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25582 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25650 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25870 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25895 | 14 | — | 0380-user-definitions.js |
| noteNames | 25910 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25926 | 27 | — | 0380-user-definitions.js |
| renameDef | 25957 | 9 | — | 0380-user-definitions.js |
| defsNow | 25967 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25973 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25989 | 1 | — | 0380-user-definitions.js |
| openDefs | 25990 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26134 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26142 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26161 | 9 | — | 0390-exchange-rates.js |
| openRates | 26170 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26204 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26214 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26215 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26224 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26235 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26245 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26289 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26310 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26322 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26335 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26348 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26349 | 28 | — | 0400-history-search-selection.js |
| selKey | 26382 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26383 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26407 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26432 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26440 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26469 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26477 | 12 | — | 0400-history-search-selection.js |
| selMore | 26489 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26562 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26567 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26579 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26580 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26596 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26605 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26630 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26655 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26669 | 7 | — | 0410-memory-keys.js |
| showMemory | 26676 | 9 | — | 0410-memory-keys.js |
| memOp | 26691 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26708 | 3 | — | 0410-memory-keys.js |
| memAdd | 26711 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26762 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26779 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26789 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26795 | 5 | — | 0420-what-is-new.js |
| closeNews | 26802 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26803 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26848 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26871 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26872 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26875 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26886 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26888 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26917 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26927 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26932 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26941 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26993 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27009 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27018 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27027 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27045 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27067 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27085 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27094 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27111 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27114 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27120 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27129 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27139 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27150 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27174 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27195 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27196 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27210 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27222 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27237 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27341 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27348 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27376 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27382 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27391 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27398 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27406 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27408 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27414 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27419 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27424 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27425 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27426 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27435 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27440 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27451 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27458 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27482 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27485 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27502 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27533 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27540 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27543 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27546 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27550 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27561 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27580 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27799 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27817 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27819 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27827 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27830 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27839 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27846 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27853 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27881 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27882 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27886 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27898 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27912 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27974 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28007 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28095 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28108 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28141 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28205 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28207 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28245 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28276 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28298 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28357 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28367 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28377 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28475 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28549 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28598 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28672 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28712 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28718 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28776 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28785 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28805 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28807 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28812 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28813 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28859 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28874 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28878 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28884 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28890 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28936 | 1 | — | 0450-conversion.js |
| fuelFrom | 28937 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28940 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28959 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28961 | 5 | — | 0460-statistics-1.js |
| statNum | 28967 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28982 | 5 | — | 0460-statistics-1.js |
| statVal | 28991 | 4 | — | 0460-statistics-1.js |
| statPlain | 29003 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29014 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29026 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29038 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29051 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29058 | 4 | — | 0460-statistics-1.js |
| statMedian | 29068 | 1 | — | 0460-statistics-1.js |
| statSum | 29072 | 5 | — | 0460-statistics-1.js |
| statOne | 29078 | 17 | — | 0460-statistics-1.js |
| allSame | 29098 | 1 | — | 0460-statistics-1.js |
| statLine | 29101 | 17 | — | 0460-statistics-1.js |
| statR2 | 29120 | 10 | — | 0460-statistics-1.js |
| statModels | 29131 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29250 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29260 | 14 | — | 0460-statistics-1.js |
| slipKey | 29302 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29304 | 155 | — | 0460-statistics-1.js |
| importDecode | 29474 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29491 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29512 | 7 | — | 0460-statistics-1.js |
| importParse | 29520 | 33 | — | 0460-statistics-1.js |
| importFailText | 29553 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29564 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29579 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29654 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29678 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29684 | 2 | — | 0460-statistics-1.js |
| noteWord | 29688 | 1 | — | 0460-statistics-1.js |
| noteUses | 29690 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29704 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30375 | 9 | — | 0460-statistics-1.js |
| DISTS | 30385 | 7 | — | 0460-statistics-1.js |
| distCheck | 30394 | 7 | — | 0460-statistics-1.js |
| distPdf | 30402 | 14 | — | 0460-statistics-1.js |
| distMoments | 30437 | 7 | — | 0470-statistics-2.js |
| distRange | 30444 | 8 | — | 0470-statistics-2.js |
| distExpr | 30458 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30475 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30518 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30546 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30562 | 8 | — | 0470-statistics-2.js |
| tickNum | 30570 | 1 | — | 0470-statistics-2.js |
| binStep | 30574 | 10 | — | 0470-statistics-2.js |
| statPoly | 30585 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30606 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30608 | 1 | — | 0470-statistics-2.js |
| statsNow | 30614 | 1 | — | 0470-statistics-2.js |
| statsWith | 30621 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30633 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30656 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30670 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31408 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31795 | 1 | — | 0480-tools-1.js |
| toolMatches | 31796 | 6 | — | 0480-tools-1.js |
| toolTexts | 31807 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31820 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31829 | 4 | — | 0480-tools-1.js |
| toolMoment | 31838 | 1 | — | 0480-tools-1.js |
| toolCopy | 31839 | 1 | — | 0480-tools-1.js |
| toolKeep | 31840 | 1 | — | 0480-tools-1.js |
| toolMemo | 31842 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31843 | 1 | — | 0480-tools-1.js |
| itApi | 31844 | 8 | — | 0480-tools-1.js |
| loadCAD | 31853 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31859 | 4 | — | 0480-tools-1.js |
| cadApi | 31863 | 12 | — | 0480-tools-1.js |
| openCAD | 31875 | 4 | — | 0480-tools-1.js |
| pickCad | 31881 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31906 | 8 | — | 0480-tools-1.js |
| cadArrived | 31914 | 26 | — | 0480-tools-1.js |
| loadAR | 31941 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31944 | 4 | — | 0480-tools-1.js |
| arApi | 31950 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31957 | 3 | — | 0480-tools-1.js |
| loadTech | 31963 | 4 | — | 0480-tools-1.js |
| jsonOf | 31967 | 1 | — | 0480-tools-1.js |
| techApi | 31968 | 23 | — | 0480-tools-1.js |
| openTech | 31991 | 3 | — | 0480-tools-1.js |
| addToolLine | 31996 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32010 | 1 | — | 0480-tools-1.js |
| itKindOf | 32015 | 15 | — | 0480-tools-1.js |
| itWork | 32030 | 4 | — | 0480-tools-1.js |
| itPreview | 32035 | 8 | — | 0480-tools-1.js |
| itCommit | 32044 | 8 | — | 0480-tools-1.js |
| updateItBand | 32055 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32071 | 3 | — | 0480-tools-1.js |
| useTool | 32074 | 11 | — | 0480-tools-1.js |
| toolRow | 32085 | 5 | — | 0480-tools-1.js |
| openTools | 32090 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32156 | 2 | — | 0480-tools-1.js |
| PV | 32159 | 23 | — | 0480-tools-1.js |
| PHYS | 32184 | 144 | — | 0480-tools-1.js |
| sigDigits | 32329 | 8 | — | 0480-tools-1.js |
| sigRound | 32339 | 13 | — | 0480-tools-1.js |
| unitShow | 32353 | 1 | — | 0480-tools-1.js |
| supNum | 32354 | 1 | — | 0480-tools-1.js |
| unitDim | 32357 | 8 | — | 0480-tools-1.js |
| physValue | 32367 | 15 | — | 0480-tools-1.js |
| physParse | 32383 | 6 | — | 0480-tools-1.js |
| physSolve | 32390 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32431 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32632 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32633 | 1 | — | 0480-tools-1.js |
| prRng | 32636 | 5 | — | 0480-tools-1.js |
| prGcd | 32641 | 1 | — | 0480-tools-1.js |
| prQ | 32642 | 1 | — | 0480-tools-1.js |
| prQtext | 32643 | 1 | — | 0480-tools-1.js |
| prPoly | 32646 | 9 | — | 0480-tools-1.js |
| prMake | 32656 | 75 | — | 0480-tools-1.js |
| prSteps | 32732 | 1 | — | 0480-tools-1.js |
| prAsk | 32733 | 6 | — | 0480-tools-1.js |
| prAnswer | 32740 | 8 | — | 0480-tools-1.js |
| prParts | 32749 | 7 | — | 0480-tools-1.js |
| prJudge | 32757 | 23 | — | 0480-tools-1.js |
| prHint | 32781 | 11 | — | 0480-tools-1.js |
| prRedo | 32792 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32793 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32794 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32798 | 2 | — | 0480-tools-1.js |
| prIsIT | 32800 | 1 | — | 0480-tools-1.js |
| prSub | 32801 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32802 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32803 | 76 | — | 0480-tools-1.js |
| prAskIT | 32879 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32905 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32917 | 18 | — | 0480-tools-1.js |
| prHintIT | 32936 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32964 | 32 | — | 0480-tools-1.js |
| itGoName | 33112 | 6 | — | 0490-tools-2.js |
| itGo | 33118 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33123 | 23 | — | 0490-tools-2.js |
| openITIndex | 33146 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33160 | 13 | — | 0490-tools-2.js |
| prPrint | 33173 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33183 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33293 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33377 | 1 | — | 0490-tools-2.js |
| cardOf | 33386 | 1 | — | 0490-tools-2.js |
| levelName | 33387 | 1 | — | 0490-tools-2.js |
| openLearn | 33388 | 30 | — | 0490-tools-2.js |
| cardGraph | 33419 | 34 | — | 0490-tools-2.js |
| cardExample | 33457 | 18 | — | 0490-tools-2.js |
| cardSection | 33475 | 1 | — | 0490-tools-2.js |
| symLearned | 33492 | 1 | — | 0490-tools-2.js |
| symDictInto | 33493 | 26 | — | 0490-tools-2.js |
| symExample | 33523 | 7 | — | 0490-tools-2.js |
| symSlider | 33531 | 25 | — | 0490-tools-2.js |
| openSymCard | 33557 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33584 | 33 | — | 0490-tools-2.js |
| openCard | 33618 | 34 | — | 0490-tools-2.js |
| autoArgs | 33653 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33663 | 27 | — | 0490-tools-2.js |
| keyWhere | 33694 | 8 | — | 0490-tools-2.js |
| howShown | 33702 | 1 | — | 0490-tools-2.js |
| howGo | 33703 | 1 | — | 0490-tools-2.js |
| howRow | 33704 | 9 | — | 0490-tools-2.js |
| cardForLine | 33714 | 24 | — | 0490-tools-2.js |
| cardKeys | 33739 | 1 | — | 0490-tools-2.js |
| cardHow | 33744 | 7 | — | 0490-tools-2.js |
| lsE | 33752 | 1 | — | 0490-tools-2.js |
| lsS | 33753 | 1 | — | 0490-tools-2.js |
| ownText | 33755 | 1 | — | 0490-tools-2.js |
| lessonFill | 33766 | 10 | — | 0490-tools-2.js |
| prHow | 33778 | 1 | — | 0490-tools-2.js |
| unitSheet | 33781 | 10 | — | 0490-tools-2.js |
| newestLine | 33794 | 1 | — | 0490-tools-2.js |
| openToolId | 33795 | 1 | — | 0490-tools-2.js |
| open3dTry | 33796 | 7 | — | 0490-tools-2.js |
| needLine | 33803 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33804 | 36 | — | 0490-tools-2.js |
| openAppCard | 33840 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33859 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33864 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33872 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33884 | 8 | — | 0500-lists.js |
| openLists | 33892 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33902 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33969 | 2 | — | 0510-result-actions.js |
| copyActs | 33971 | 1 | — | 0510-result-actions.js |
| valueSheet | 33972 | 6 | — | 0510-result-actions.js |
| resultSheet | 33986 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33999 | 7 | — | 0510-result-actions.js |
| keepResult | 34013 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34186 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34391 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34428 | 11 | — | 0520-settings.js |
| fitBar | 34445 | 8 | — | 0520-settings.js |
| fitEntry | 34463 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34479 | 10 | — | 0520-settings.js |
| precisionSheet | 34490 | 14 | — | 0520-settings.js |
| cycle | 34504 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34530 | 5 | — | 0530-about.js |
| shareApp | 34536 | 6 | — | 0530-about.js |
| sendFeedback | 34544 | 9 | — | 0530-about.js |
| openAbout | 34553 | 51 | — | 0530-about.js |
| loadLicenses | 34605 | 10 | — | 0530-about.js |
| openLicenses | 34615 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34645 | 1 | — | 0540-pro.js |
| proPrompt | 34651 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34688 | 5 | — | 0540-pro.js |
| openTerms | 34696 | 1 | — | 0540-pro.js |
| cautionLine | 34702 | 4 | — | 0540-pro.js |
| joinSentences | 34707 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34712 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34724 | 1 | — | 0540-pro.js |
| PRO_LINE | 34726 | 24 | — | 0540-pro.js |
| PRO_INFO | 34751 | 32 | — | 0540-pro.js |
| proFeatures | 34787 | 7 | — | 0540-pro.js |
| proIco | 34817 | 6 | — | 0540-pro.js |
| freeFeatures | 34824 | 6 | — | 0540-pro.js |
| openPro | 34830 | 7 | — | 0540-pro.js |
| proStrip | 34841 | 18 | — | 0540-pro.js |
| fillPro | 34859 | 78 | — | 0540-pro.js |
| buyPro | 34937 | 4 | — | 0540-pro.js |
| restorePro | 34941 | 5 | — | 0540-pro.js |
| proChanged | 34947 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34963 | 30 | — | 0550-export.js |
| plainNumber | 34998 | 4 | — | 0550-export.js |
| clearHistImport | 35010 | 4 | histImport | 0550-export.js |
| importHistory | 35014 | 6 | histImport | 0550-export.js |
| csvContext | 35035 | 6 | — | 0550-export.js |
| readContext | 35041 | 13 | — | 0550-export.js |
| mapSnapshot | 35054 | 1 | — | 0550-export.js |
| fitFormOk | 35059 | 1 | — | 0550-export.js |
| histArith | 35065 | 28 | — | 0550-export.js |
| histValueOk | 35093 | 1 | — | 0550-export.js |
| histDec | 35101 | 1 | — | 0550-export.js |
| histKindCell | 35109 | 1 | — | 0550-export.js |
| histValueCell | 35116 | 1 | — | 0550-export.js |
| histSolFits | 35119 | 9 | — | 0550-export.js |
| histValueFits | 35131 | 21 | — | 0550-export.js |
| histToolFromFile | 35156 | 15 | — | 0550-export.js |
| withZeros | 35173 | 1 | — | 0550-export.js |
| histKeyExpr | 35174 | 1 | — | 0550-export.js |
| histFromComma | 35176 | 7 | — | 0550-export.js |
| histFromFile | 35187 | 6 | — | 0550-export.js |
| histExprFromFile | 35196 | 4 | — | 0550-export.js |
| histMinute | 35202 | 1 | — | 0550-export.js |
| histFileSame | 35215 | 23 | — | 0550-export.js |
| histAnswerKey | 35241 | 6 | — | 0550-export.js |
| histSameLine | 35250 | 2 | — | 0550-export.js |
| renumberRead | 35256 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35271 | 6 | — | 0550-export.js |
| parseHistoryFile | 35278 | 91 | — | 0550-export.js |
| histCsvKey | 35394 | 1 | — | 0550-export.js |
| readHistoryFile | 35403 | 85 | histPinned | 0550-export.js |
| historyFileText | 35492 | 1 | — | 0550-export.js |
| exportHistory | 35495 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35526 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35531 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35539 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35549 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35555 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35564 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35582 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35612 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35635 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35642 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35677 | 7 | — | 0570-back-pause.js |
| resetKeys | 35688 | 5 | — | 0570-back-pause.js |
| resetSheet | 35693 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35718 | 12 | — | 0570-back-pause.js |
| undoReady | 35732 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35736 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35738 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35741 | 7 | — | 0570-back-pause.js |
| resetAll | 35748 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35778 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35787 | 23 | — | 0570-back-pause.js |
| defsOf | 35810 | 1 | — | 0570-back-pause.js |
| namesGone | 35812 | 10 | — | 0570-back-pause.js |
| putBackLater | 35825 | 7 | — | 0570-back-pause.js |
| lostSheet | 35834 | 10 | — | 0570-back-pause.js |
| resetUndo | 35844 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35905 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35914 | 4 | — | 0570-back-pause.js |
| plainObj | 35918 | 1 | — | 0570-back-pause.js |
| keptInner | 35920 | 1 | — | 0570-back-pause.js |
| nameOk | 35922 | 1 | — | 0570-back-pause.js |
| textOk | 35923 | 1 | — | 0570-back-pause.js |
| defVarOk | 35924 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35925 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35928 | 2 | — | 0570-back-pause.js |
| backupValue | 35931 | 57 | — | 0570-back-pause.js |
| backupCheck | 35991 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36040 | 4 | — | 0570-back-pause.js |
| utf8Size | 36065 | 10 | — | 0570-back-pause.js |
| megabytes | 36075 | 1 | — | 0570-back-pause.js |
| groupedInt | 36076 | 1 | — | 0570-back-pause.js |
| backupOver | 36078 | 35 | — | 0570-back-pause.js |
| backupData | 36114 | 24 | — | 0570-back-pause.js |
| backupExport | 36138 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36175 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36189 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36207 | 13 | — | 0570-back-pause.js |
| backupArrived | 36221 | 7 | — | 0570-back-pause.js |
| backupSheet | 36229 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36259 | 1 | — | 0570-back-pause.js |
| defineEach | 36261 | 12 | — | 0570-back-pause.js |
| backupApply | 36273 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36324 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36325 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36358 | 3 | — | 0580-boot.js |
| activeSkin | 36361 | 1 | — | 0580-boot.js |
| skinFace | 36363 | 6 | — | 0580-boot.js |
| openSettingAt | 36370 | 8 | — | 0580-boot.js |
| openThemes | 36379 | 5 | — | 0580-boot.js |
| closeSkinTip | 36389 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36390 | 21 | skinTip | 0580-boot.js |
| tellBars | 36414 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36424 | 7 | — | 0580-boot.js |
| addKeyHint | 36432 | 4 | — | 0580-boot.js |
| syncKeyHints | 36436 | 6 | — | 0580-boot.js |
| fitKeyHints | 36444 | 13 | — | 0580-boot.js |
| applyTheme | 36458 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36489 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36513 | 20 | — | 0580-boot.js |
| chooseLanguage | 36536 | 5 | — | 0580-boot.js |
| langAutoLabel | 36542 | 5 | — | 0580-boot.js |
| langAutoNote | 36547 | 1 | — | 0580-boot.js |
| setLanguage | 36548 | 25 | — | 0580-boot.js |
| boot | 36597 | 28 | — | 0580-boot.js |
| startupMark | 36630 | 8 | — | 0580-boot.js |
| startEngine | 36638 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
