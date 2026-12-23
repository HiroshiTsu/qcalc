# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,679、ページの関数の一番上の関数 1,609、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22801 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30657 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29691 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24188 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5181 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22545 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25624 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27547 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13426 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34172 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16355 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24840 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21631 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32417 | 193 | tools | 0480-tools-1.js |
| openWhole | 8866 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18949 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31395 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20624 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19715 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16578 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21423 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29291 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11171 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32171 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17141 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25964 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16100 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15853 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14128 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21097 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11332 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1707 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2699 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27781 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10596 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1714 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2204 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2440 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26134 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7995 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2664 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26262 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29564 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1711 | 46 | 2 | keepLine, releaseKept |
| histSel | 1689 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1716 | 7 | 2 | liveCell, liveCellOff |
| page | 1998 | 7 | 2 | setPage, settingsChanged |
| sugData | 12248 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1691 | 5 | 2 | memAdd, memOp |
| backupTip | 36307 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1689 | 4 | 2 | closeNews, showNews |
| fromBand | 1717 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5158 | 3 | 2 | commit, commitWork |
| stopping | 5158 | 3 | 2 | commit, commitWork |
| skinTip | 36372 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1689 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1716 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1787 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1715 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5158 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11705 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12248 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34993 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 45 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3259 | 11 | 1 | startEngine |
| ansNos | 1598 | 8 | 1 | setAnsNos |
| PRO | 1147 | 6 | 1 | proChanged |
| keysFolded | 2248 | 6 | 1 | foldKeys |
| dualKeys | 2204 | 5 | 1 | applyDualKeys |
| histTouching | 1730 | 4 | 1 | histTouchEnd |
| rpnKeys | 2157 | 4 | 1 | buildKeypad |
| digitsSeen | 26991 | 4 | 1 | digitsMark |
| histReveal | 1720 | 3 | 1 | revealHistLine |
| pinch | 1847 | 3 | 1 | bindPinch |
| engineName | 34506 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1715 | 2 | 1 | showPreview |
| progEl | 2376 | 2 | 1 | progBand |
| previewTimer | 3259 | 2 | 1 | exprChanged |
| busyTimer | 5158 | 2 | 1 | commitWork |
| flashTimer | 5456 | 2 | 1 | flashRecorded |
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
| toDisplay | 987 | 8 | — | 0050-number-format.js |
| mathSource | 1012 | 13 | — | 0050-number-format.js |
| commaMath | 1026 | 17 | — | 0050-number-format.js |
| decSign | 1044 | 1 | — | 0050-number-format.js |
| digitSpaces | 1056 | 23 | — | 0050-number-format.js |
| groupedRun | 1082 | 11 | — | 0050-number-format.js |
| barsProblem | 1096 | 5 | — | 0050-number-format.js |
| formatProblem | 1102 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1148 | 8 | — | 0060-pro.js |
| proOffered | 1156 | 1 | — | 0060-pro.js |
| hasPro | 1157 | 1 | — | 0060-pro.js |
| proGate | 1228 | 6 | — | 0060-pro.js |
| maxPrecision | 1234 | 1 | — | 0060-pro.js |
| try3dLeft | 1244 | 4 | — | 0060-pro.js |
| can3d | 1248 | 1 | — | 0060-pro.js |
| may3d | 1250 | 1 | — | 0060-pro.js |
| open3dOk | 1252 | 6 | — | 0060-pro.js |
| startTry3d | 1258 | 6 | — | 0060-pro.js |
| endTry3d | 1265 | 7 | — | 0060-pro.js |
| showTry3d | 1272 | 1 | — | 0060-pro.js |
| trycadLeft | 1277 | 1 | — | 0060-pro.js |
| trycadMark | 1281 | 1 | — | 0060-pro.js |
| trycadWasOn | 1282 | 1 | — | 0060-pro.js |
| cadOk | 1283 | 12 | — | 0060-pro.js |
| endTrycad | 1295 | 6 | — | 0060-pro.js |
| left3d | 1303 | 6 | — | 0060-pro.js |
| reviewApi | 1333 | 4 | — | 0060-pro.js |
| reviewRec | 1337 | 1 | — | 0060-pro.js |
| installTime | 1345 | 6 | — | 0060-pro.js |
| reviewWhy | 1352 | 22 | — | 0060-pro.js |
| reviewMoment | 1375 | 6 | — | 0060-pro.js |
| askReview | 1381 | 6 | — | 0060-pro.js |
| reviewNote | 1387 | 1 | — | 0060-pro.js |
| noteUse | 1393 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1398 | 9 | — | 0060-pro.js |
| reviewDone | 1408 | 7 | — | 0060-pro.js |
| decimalsOnly | 1422 | 1 | — | 0060-pro.js |
| optsFor | 1423 | 4 | — | 0060-pro.js |
| addNotes | 1430 | 4 | — | 0060-pro.js |
| exactBeside | 1437 | 4 | — | 0060-pro.js |
| plainerForms | 1441 | 17 | — | 0060-pro.js |
| engineOpts | 1458 | 7 | — | 0060-pro.js |
| timeLimit | 1488 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1506 | 14 | — | 0070-history.js |
| histLineCheck | 1546 | 16 | — | 0070-history.js |
| validAnsNo | 1562 | 1 | — | 0070-history.js |
| histNoOf | 1580 | 1 | — | 0070-history.js |
| numberLines | 1583 | 6 | histNo | 0070-history.js |
| ansSkip | 1597 | 1 | — | 0070-history.js |
| setAnsNos | 1606 | 4 | ansNos | 0070-history.js |
| ansOf | 1612 | 13 | — | 0070-history.js |
| ansFollowHistory | 1627 | 12 | — | 0070-history.js |
| ansNowIndex | 1640 | 6 | — | 0070-history.js |
| toAsk | 1661 | 1 | — | 0070-history.js |
| askUses | 1662 | 16 | — | 0070-history.js |
| saveHistoryNow | 1679 | 1 | — | 0070-history.js |
| trimHistory | 1682 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1741 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1747 | 1 | — | 0080-elements-1.js |
| histUser | 1748 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1749 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1775 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1790 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1801 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1823 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1829 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1848 | 1 | — | 0080-elements-1.js |
| pinchApply | 1851 | 9 | — | 0080-elements-1.js |
| freezeLong | 1864 | 9 | — | 0080-elements-1.js |
| thawLong | 1873 | 1 | — | 0080-elements-1.js |
| bindPinch | 1874 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1984 | 1 | — | 0080-elements-1.js |
| makeKey | 2023 | 44 | — | 0080-elements-1.js |
| bindPress | 2070 | 26 | — | 0080-elements-1.js |
| openVarPop | 2099 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2113 | 1 | — | 0080-elements-1.js |
| symPage | 2117 | 23 | — | 0080-elements-1.js |
| symFields | 2141 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2158 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2206 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2229 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2230 | 12 | — | 0080-elements-1.js |
| foldKeys | 2249 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2265 | 35 | — | 0080-elements-1.js |
| setPage | 2300 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2313 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2326 | 9 | — | 0080-elements-1.js |
| progOn | 2346 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2347 | 4 | — | 0080-elements-1.js |
| progType | 2352 | 7 | — | 0080-elements-1.js |
| progInt | 2360 | 5 | — | 0080-elements-1.js |
| progParts | 2365 | 11 | — | 0080-elements-1.js |
| progBand | 2377 | 10 | progEl | 0080-elements-1.js |
| progSave | 2387 | 1 | — | 0080-elements-1.js |
| rpnClean | 2403 | 10 | — | 0080-elements-1.js |
| rpnItem | 2414 | 8 | — | 0080-elements-1.js |
| rpnLine | 2423 | 1 | — | 0080-elements-1.js |
| rpnFill | 2425 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2432 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2439 | 1 | — | 0080-elements-1.js |
| rpnSave | 2441 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2442 | 1 | — | 0080-elements-1.js |
| rpnKey | 2446 | 7 | — | 0080-elements-1.js |
| rpnArg | 2456 | 14 | — | 0080-elements-1.js |
| rpnWork | 2473 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2483 | 1 | — | 0080-elements-1.js |
| rpnTake | 2484 | 15 | — | 0080-elements-1.js |
| rpnOp | 2499 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2524 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2535 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2546 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2552 | 7 | — | 0080-elements-1.js |
| rpnShown | 2563 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2576 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2607 | 6 | — | 0080-elements-1.js |
| progRefresh | 2614 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2619 | 37 | — | 0080-elements-1.js |
| offerUndo | 2665 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2670 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2688 | 8 | — | 0080-elements-1.js |
| tgt | 2700 | 1 | — | 0080-elements-1.js |
| targetChanged | 2701 | 1 | — | 0080-elements-1.js |
| boxSelected | 2703 | 1 | — | 0080-elements-1.js |
| insert | 2704 | 32 | — | 0080-elements-1.js |
| naturalKey | 2741 | 17 | — | 0080-elements-1.js |
| naturalMove | 2760 | 11 | — | 0080-elements-1.js |
| mlOn | 2778 | 1 | — | 0080-elements-1.js |
| mlSetup | 2789 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2818 | 1 | — | 0080-elements-1.js |
| mlFromField | 2821 | 12 | — | 0080-elements-1.js |
| mlChanged | 2834 | 12 | — | 0080-elements-1.js |
| mlWords | 2847 | 5 | — | 0080-elements-1.js |
| mlTeX | 2857 | 15 | — | 0080-elements-1.js |
| mlInsert | 2873 | 11 | — | 0080-elements-1.js |
| mlAction | 2885 | 9 | — | 0080-elements-1.js |
| action | 2894 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2984 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3102 | 14 | — | 0080-elements-1.js |
| autosize | 3116 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3138 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3145 | 15 | — | 0080-elements-1.js |
| revealX | 3160 | 15 | — | 0080-elements-1.js |
| focusExpr | 3175 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3193 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3226 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3242 | 7 | — | 0090-elements-2.js |
| normalizeField | 3249 | 7 | — | 0090-elements-2.js |
| noteField | 3266 | 9 | — | 0090-elements-2.js |
| stepField | 3275 | 13 | — | 0090-elements-2.js |
| syncTyping | 3290 | 1 | — | 0090-elements-2.js |
| exprChanged | 3291 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3312 | 1 | — | 0090-elements-2.js |
| asRead | 3313 | 1 | — | 0090-elements-2.js |
| treeProblem | 3315 | 16 | — | 0090-elements-2.js |
| isOpen | 3332 | 1 | — | 0090-elements-2.js |
| updateMathView | 3336 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3366 | 8 | — | 0090-elements-2.js |
| mathMarks | 3377 | 9 | — | 0090-elements-2.js |
| naturalSource | 3389 | 8 | — | 0090-elements-2.js |
| revealAt | 3397 | 10 | — | 0090-elements-2.js |
| revealIn | 3408 | 5 | — | 0090-elements-2.js |
| inputNotes | 3445 | 74 | — | 0090-elements-2.js |
| withNotes | 3521 | 10 | — | 0090-elements-2.js |
| previewFor | 3533 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3558 | 9 | — | 0090-elements-2.js |
| previewRefs | 3570 | 9 | — | 0090-elements-2.js |
| runPreview | 3579 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3616 | 16 | — | 0090-elements-2.js |
| shownText | 3633 | 6 | — | 0090-elements-2.js |
| displayResult | 3639 | 6 | — | 0090-elements-2.js |
| copyResultText | 3647 | 5 | — | 0090-elements-2.js |
| latexOf | 3655 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3689 | 20 | — | 0090-elements-2.js |
| ungroupText | 3711 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3717 | 4 | — | 0090-elements-2.js |
| resultText | 3721 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3732 | 40 | — | 0090-elements-2.js |
| supText | 3785 | 1 | — | 0090-elements-2.js |
| topApprox | 3787 | 13 | — | 0090-elements-2.js |
| resultLines | 3801 | 7 | — | 0090-elements-2.js |
| hasUnits | 3809 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3815 | 7 | — | 0090-elements-2.js |
| numberNodes | 3825 | 41 | — | 0090-elements-2.js |
| plainInto | 3867 | 14 | — | 0090-elements-2.js |
| groupText | 3887 | 14 | — | 0090-elements-2.js |
| mathWords | 3905 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3969 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4000 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4037 | 7 | — | 0090-elements-2.js |
| showResult | 4044 | 20 | — | 0090-elements-2.js |
| showReply | 4064 | 1 | — | 0090-elements-2.js |
| fitLines | 4067 | 27 | — | 0090-elements-2.js |
| isMathWord | 4097 | 1 | — | 0090-elements-2.js |
| mathResult | 4100 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4240 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4241 | 6 | — | 0090-elements-2.js |
| localMessage | 4247 | 13 | — | 0090-elements-2.js |
| sayable | 4268 | 1 | — | 0090-elements-2.js |
| POLE | 4269 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4270 | 1 | — | 0090-elements-2.js |
| typedCall | 4272 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4276 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4287 | 1 | — | 0100-giac-1.js |
| casKind | 4291 | 4 | — | 0100-giac-1.js |
| lateReply | 4295 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4297 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4308 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4309 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4319 | 7 | — | 0100-giac-1.js |
| casHint | 4327 | 13 | — | 0100-giac-1.js |
| casLoad | 4343 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4347 | 9 | — | 0100-giac-1.js |
| casFailText | 4358 | 1 | — | 0100-giac-1.js |
| casPlain | 4365 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4366 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4371 | 6 | — | 0100-giac-1.js |
| casSame | 4379 | 5 | — | 0100-giac-1.js |
| casNum | 4400 | 7 | — | 0100-giac-1.js |
| casClose | 4409 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4413 | 1 | — | 0100-giac-1.js |
| listOf | 4414 | 1 | — | 0100-giac-1.js |
| casCheck | 4415 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4522 | 4 | — | 0100-giac-1.js |
| casDefinite | 4531 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4583 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4613 | 21 | — | 0100-giac-1.js |
| topSplit | 4635 | 9 | — | 0100-giac-1.js |
| casAngled | 4649 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4655 | 12 | — | 0100-giac-1.js |
| casSigned | 4670 | 9 | — | 0100-giac-1.js |
| casTry | 4679 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4816 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4837 | 64 | — | 0100-giac-1.js |
| whyNone | 4902 | 6 | — | 0100-giac-1.js |
| topArgs | 4909 | 10 | — | 0100-giac-1.js |
| orderNote | 4921 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4924 | 1 | — | 0100-giac-1.js |
| engineForm | 4925 | 1 | — | 0100-giac-1.js |
| exactAgain | 4936 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4947 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4985 | 15 | — | 0100-giac-1.js |
| quantityName | 5000 | 1 | — | 0100-giac-1.js |
| dimText | 5002 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5014 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5019 | 25 | — | 0100-giac-1.js |
| showPreview | 5052 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5064 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5065 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5066 | 36 | — | 0100-giac-1.js |
| inchHint | 5105 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5116 | 1 | — | 0100-giac-1.js |
| symbolNote | 5119 | 20 | — | 0100-giac-1.js |
| inchNote | 5139 | 11 | — | 0100-giac-1.js |
| cutMessage | 5151 | 6 | — | 0100-giac-1.js |
| commit | 5169 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5181 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5450 | 1 | — | 0100-giac-1.js |
| keptStale | 5451 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5453 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5457 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5464 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5508 | 19 | — | 0100-giac-1.js |
| releaseKept | 5529 | 31 | kept | 0100-giac-1.js |
| keptCut | 5566 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5614 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5638 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5648 | 16 | — | 0100-giac-1.js |
| definitionMade | 5664 | 24 | — | 0100-giac-1.js |
| setInput | 5688 | 11 | — | 0100-giac-1.js |
| hasAns | 5705 | 1 | — | 0110-giac-2.js |
| ansResolved | 5706 | 14 | — | 0110-giac-2.js |
| ansAgain | 5725 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5749 | 7 | — | 0110-giac-2.js |
| announce | 5781 | 7 | — | 0110-giac-2.js |
| formBoxes | 5814 | 1 | — | 0110-giac-2.js |
| cfRow | 5816 | 1 | — | 0110-giac-2.js |
| cfCol | 5817 | 1 | — | 0110-giac-2.js |
| cfOp | 5818 | 1 | — | 0110-giac-2.js |
| cfBig | 5819 | 1 | — | 0110-giac-2.js |
| cfT | 5820 | 1 | — | 0110-giac-2.js |
| cfLbl | 5821 | 1 | — | 0110-giac-2.js |
| textWidth | 5921 | 1 | — | 0110-giac-2.js |
| cfTeX | 5923 | 1 | — | 0110-giac-2.js |
| renderTeX | 5924 | 4 | — | 0110-giac-2.js |
| scanBox | 5932 | 11 | — | 0110-giac-2.js |
| boxText | 5944 | 5 | — | 0110-giac-2.js |
| isName | 5949 | 1 | — | 0110-giac-2.js |
| asUnknown | 5952 | 5 | — | 0110-giac-2.js |
| formUnknown | 5960 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5962 | 9 | — | 0110-giac-2.js |
| formVar | 5972 | 5 | — | 0110-giac-2.js |
| formValue | 5977 | 10 | — | 0110-giac-2.js |
| eqNames | 5988 | 4 | — | 0110-giac-2.js |
| countEq | 5992 | 1 | — | 0110-giac-2.js |
| formProblems | 5994 | 36 | — | 0110-giac-2.js |
| formMissing | 6031 | 9 | — | 0110-giac-2.js |
| openForm | 6041 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6164 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6226 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6250 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6300 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6304 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6339 | 7 | — | 0110-giac-2.js |
| showCellPos | 6346 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6351 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6379 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6389 | 1 | — | 0110-giac-2.js |
| buildEquations | 6390 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6424 | 2 | — | 0110-giac-2.js |
| removeEquation | 6426 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6437 | 6 | — | 0110-giac-2.js |
| eqSide | 6444 | 5 | — | 0110-giac-2.js |
| solveExpr | 6449 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6463 | 4 | — | 0110-giac-2.js |
| closeForm | 6467 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6479 | 4 | — | 0110-giac-2.js |
| focusBox | 6486 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6495 | 11 | — | 0110-giac-2.js |
| formEnter | 6509 | 17 | — | 0110-giac-2.js |
| formChanged | 6526 | 68 | — | 0110-giac-2.js |
| revealResult | 6598 | 14 | — | 0110-giac-2.js |
| formInsert | 6613 | 17 | — | 0110-giac-2.js |
| formCalculate | 6630 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6663 | 8 | — | 0110-giac-2.js |
| formRestore | 6671 | 8 | — | 0110-giac-2.js |
| formRemember | 6680 | 19 | — | 0110-giac-2.js |
| keepDraft | 6702 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6707 | 5 | — | 0110-giac-2.js |
| formStep | 6713 | 14 | — | 0110-giac-2.js |
| formClear | 6727 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6738 | 23 | — | 0110-giac-2.js |
| matrixCells | 6762 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6772 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6785 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6802 | 11 | — | 0110-giac-2.js |
| pasteValue | 6815 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6823 | 10 | — | 0110-giac-2.js |
| pastedValues | 6834 | 12 | — | 0110-giac-2.js |
| pasteText | 6848 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6854 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6921 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6930 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6959 | 27 | — | 0110-giac-2.js |
| parseBlock | 6986 | 17 | — | 0110-giac-2.js |
| formPaste | 7003 | 42 | — | 0110-giac-2.js |
| splitTop | 7047 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7058 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7101 | 9 | — | 0110-giac-2.js |
| hasX | 7116 | 1 | — | 0110-giac-2.js |
| r6 | 7117 | 1 | — | 0110-giac-2.js |
| eqVars | 7118 | 4 | — | 0110-giac-2.js |
| formGraphable | 7122 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7142 | 12 | — | 0110-giac-2.js |
| around | 7154 | 1 | — | 0110-giac-2.js |
| pairText | 7155 | 1 | — | 0110-giac-2.js |
| formGraph | 7156 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7240 | 11 | — | 0120-giac-3.js |
| plotSystem | 7252 | 15 | — | 0120-giac-3.js |
| matrixRows | 7278 | 15 | — | 0120-giac-3.js |
| graphRoute | 7293 | 32 | — | 0120-giac-3.js |
| graphOf | 7325 | 23 | — | 0120-giac-3.js |
| graphLabel | 7349 | 2 | — | 0120-giac-3.js |
| plottable | 7356 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7365 | 1 | — | 0120-giac-3.js |
| beforeClose | 7367 | 4 | — | 0120-giac-3.js |
| selectBox | 7373 | 17 | — | 0120-giac-3.js |
| firstPart | 7392 | 1 | — | 0120-giac-3.js |
| referenceParts | 7406 | 1 | — | 0120-giac-3.js |
| referenceText | 7407 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7408 | 1 | — | 0120-giac-3.js |
| lineRefs | 7410 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7411 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7433 | 16 | — | 0120-giac-3.js |
| rowValue | 7479 | 8 | — | 0120-giac-3.js |
| insertText | 7490 | 1 | — | 0120-giac-3.js |
| wrapValue | 7491 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7494 | 7 | — | 0120-giac-3.js |
| roundHowText | 7502 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7508 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7514 | 1 | — | 0120-giac-3.js |
| sureZeros | 7519 | 5 | — | 0120-giac-3.js |
| farFrom | 7525 | 8 | — | 0120-giac-3.js |
| halfUlp | 7534 | 1 | — | 0120-giac-3.js |
| keptValue | 7542 | 7 | — | 0120-giac-3.js |
| applyUnc | 7551 | 1 | — | 0120-giac-3.js |
| settlePM | 7556 | 1 | — | 0120-giac-3.js |
| settleUnc | 7561 | 22 | — | 0120-giac-3.js |
| pmRight | 7600 | 1 | — | 0120-giac-3.js |
| lossKind | 7601 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7616 | 1 | — | 0120-giac-3.js |
| lossFound | 7619 | 18 | — | 0120-giac-3.js |
| settleLoss | 7639 | 34 | — | 0120-giac-3.js |
| lossPreview | 7675 | 6 | — | 0120-giac-3.js |
| decParts | 7683 | 1 | — | 0120-giac-3.js |
| sigDigits | 7685 | 1 | — | 0120-giac-3.js |
| roundSig | 7687 | 1 | — | 0120-giac-3.js |
| decAgree | 7689 | 1 | — | 0120-giac-3.js |
| curPrecision | 7691 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7695 | 1 | — | 0120-giac-3.js |
| ansBack | 7711 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7729 | 1 | — | 0120-giac-3.js |
| bigGet | 7735 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7738 | 1 | — | 0120-giac-3.js |
| bigTried | 7739 | 1 | — | 0120-giac-3.js |
| hpGet | 7740 | 1 | — | 0120-giac-3.js |
| selUnc | 7744 | 5 | — | 0120-giac-3.js |
| lineUsable | 7750 | 1 | — | 0120-giac-3.js |
| refApprox | 7752 | 6 | — | 0120-giac-3.js |
| refineRefs | 7762 | 36 | — | 0120-giac-3.js |
| askExact | 7804 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7812 | 10 | — | 0120-giac-3.js |
| knowSure | 7824 | 26 | — | 0120-giac-3.js |
| sureRefs | 7851 | 1 | — | 0120-giac-3.js |
| lineAgain | 7857 | 1 | — | 0120-giac-3.js |
| ungrouped | 7858 | 1 | — | 0120-giac-3.js |
| bigExact | 7859 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7901 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7913 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7919 | 4 | — | 0120-giac-3.js |
| insertResult | 7924 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7962 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7971 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7973 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7979 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7980 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7988 | 1 | — | 0120-giac-3.js |
| renderHistory | 7996 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8035 | 4 | — | 0120-giac-3.js |
| drawOlder | 8039 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8054 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8058 | 12 | — | 0120-giac-3.js |
| historyItem | 8071 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8134 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8160 | 16 | — | 0120-giac-3.js |
| oneItems | 8182 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8183 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8184 | 11 | — | 0120-giac-3.js |
| oneLines | 8195 | 14 | — | 0120-giac-3.js |
| edgeFade | 8211 | 6 | — | 0120-giac-3.js |
| fadeSel | 8221 | 1 | — | 0120-giac-3.js |
| fadesIn | 8222 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8235 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8244 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8270 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8321 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8322 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8330 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8364 | 93 | — | 0120-giac-3.js |
| functionOfX | 8460 | 8 | — | 0120-giac-3.js |
| outerParens | 8469 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8488 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8547 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8557 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8567 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8580 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8584 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8596 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8598 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8611 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8614 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8634 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8640 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8641 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8648 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8678 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8679 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8683 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8701 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8819 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8866 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9052 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9114 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9146 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9167 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10281 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10295 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10298 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10304 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10305 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10322 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10326 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10327 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10339 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10349 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10411 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10451 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10580 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10622 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10629 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10630 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10642 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10643 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10644 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10645 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10651 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10677 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10685 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10751 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10793 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10802 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10811 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10820 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10830 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10844 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10860 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10865 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10877 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10878 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10880 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10883 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10889 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10901 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10902 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10904 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10913 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10928 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10939 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10940 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10957 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10973 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10988 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11002 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11003 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11005 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11051 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11069 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11077 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11098 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11099 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11110 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11123 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11157 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11171 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11324 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11333 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11351 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11360 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11381 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11387 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11408 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11414 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11424 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11439 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11471 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11476 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11515 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11544 | 17 | — | 0150-a-line-of-the.js |
| panel | 11563 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11608 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11677 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11685 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11706 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11711 | 14 | — | 0160-examples.js |
| runStarter | 11725 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11735 | 1 | — | 0160-examples.js |
| useExample | 11877 | 5 | — | 0160-examples.js |
| openExamples | 11882 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11916 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11951 | 7 | — | 0170-catalogs.js |
| catName | 11995 | 1 | — | 0170-catalogs.js |
| openCatalog | 12114 | 73 | — | 0170-catalogs.js |
| catalogRow | 12187 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12221 | 11 | — | 0170-catalogs.js |
| useItem | 12232 | 5 | — | 0170-catalogs.js |
| unitText | 12274 | 5 | — | 0170-catalogs.js |
| loadSugData | 12279 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12286 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12314 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12330 | 15 | — | 0170-catalogs.js |
| unitsIn | 12347 | 14 | — | 0170-catalogs.js |
| unitNote | 12361 | 1 | — | 0170-catalogs.js |
| conversionChips | 12396 | 13 | — | 0170-catalogs.js |
| nameChips | 12411 | 40 | — | 0170-catalogs.js |
| unitCategory | 12452 | 4 | — | 0170-catalogs.js |
| showSuggest | 12456 | 11 | — | 0170-catalogs.js |
| applySuggest | 12468 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12489 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12531 | 62 | — | 0170-catalogs.js |
| argContext | 12598 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12616 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12652 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12680 | 1 | — | 0180-plot.js |
| topParts | 12682 | 12 | — | 0180-plot.js |
| topEquals | 12695 | 9 | — | 0180-plot.js |
| lineItems | 12707 | 28 | — | 0180-plot.js |
| equal2dKey | 12739 | 1 | — | 0180-plot.js |
| equal2dFor | 12740 | 9 | — | 0180-plot.js |
| plotItems | 12749 | 7 | — | 0180-plot.js |
| itemDefines | 12759 | 1 | — | 0180-plot.js |
| boxKind | 12774 | 1 | — | 0180-plot.js |
| tRange | 12776 | 1 | — | 0180-plot.js |
| sampleCurve | 12778 | 27 | — | 0180-plot.js |
| marchCells | 12807 | 48 | — | 0180-plot.js |
| gridAxis | 12855 | 1 | — | 0180-plot.js |
| computeImplicit | 12857 | 50 | — | 0180-plot.js |
| implicitWindow | 12908 | 8 | — | 0180-plot.js |
| shownExpr | 12919 | 1 | — | 0180-plot.js |
| setItems | 12920 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12960 | 1 | — | 0190-sliders.js |
| sliderLetters | 12962 | 10 | — | 0190-sliders.js |
| withSliders | 12973 | 7 | — | 0190-sliders.js |
| sliderOf | 12983 | 9 | — | 0190-sliders.js |
| sliderSet | 12992 | 5 | — | 0190-sliders.js |
| sliderValues | 12997 | 5 | — | 0190-sliders.js |
| sliderShown | 13002 | 1 | — | 0190-sliders.js |
| sliderBox | 13005 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13133 | 22 | — | 0190-sliders.js |
| sliderGif | 13157 | 39 | — | 0190-sliders.js |
| frameWithBand | 13197 | 12 | — | 0190-sliders.js |
| closedCurve | 13211 | 6 | — | 0190-sliders.js |
| selfCrossings | 13223 | 35 | — | 0190-sliders.js |
| crossesItself | 13258 | 38 | — | 0190-sliders.js |
| overlapShare | 13299 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13335 | 1 | — | 0190-sliders.js |
| curveValue | 13336 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13352 | 23 | — | 0190-sliders.js |
| computeCurves | 13375 | 12 | — | 0190-sliders.js |
| curvesBox | 13388 | 8 | — | 0190-sliders.js |
| drawCurves | 13396 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13416 | 10 | — | 0190-sliders.js |
| openPlot | 13426 | 207 | — | 0190-sliders.js |
| openPlotWith | 13641 | 30 | — | 0190-sliders.js |
| askEngine | 13676 | 4 | — | 0190-sliders.js |
| askNumber | 13685 | 4 | — | 0190-sliders.js |
| askText | 13691 | 1 | — | 0190-sliders.js |
| withoutC | 13695 | 8 | — | 0190-sliders.js |
| applyPending | 13704 | 45 | — | 0190-sliders.js |
| compute | 13749 | 98 | — | 0190-sliders.js |
| autoView | 13847 | 50 | — | 0190-sliders.js |
| ctlRoom | 13898 | 4 | — | 0190-sliders.js |
| withoutRoom | 13903 | 5 | — | 0190-sliders.js |
| gifRoom | 13909 | 5 | — | 0190-sliders.js |
| niceStep | 13914 | 6 | — | 0190-sliders.js |
| engineNum | 13921 | 3 | — | 0190-sliders.js |
| fmt | 13925 | 7 | — | 0190-sliders.js |
| gridValues | 13934 | 8 | — | 0190-sliders.js |
| viewOk | 13943 | 4 | — | 0190-sliders.js |
| draw | 13947 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14058 | 27 | — | 0190-sliders.js |
| shortValue | 14087 | 10 | — | 0190-sliders.js |
| zoom | 14097 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14128 | 134 | — | 0190-sliders.js |
| showPoint | 14262 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14288 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14336 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14337 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14342 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14358 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14362 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14363 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14378 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14407 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14417 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14438 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14501 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14512 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14523 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14533 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14559 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14575 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14596 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14610 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14629 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14649 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14662 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14691 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14696 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14719 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14739 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14762 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14768 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14775 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14794 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14825 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14837 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14850 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14852 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14857 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14863 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14864 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14866 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14867 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14874 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14885 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14913 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14981 | 62 | — | 0230-area.js |
| syncAreaBox | 15044 | 8 | — | 0230-area.js |
| setAreaOpen | 15054 | 11 | — | 0230-area.js |
| revToggled | 15067 | 11 | — | 0230-area.js |
| revFailed | 15086 | 6 | — | 0230-area.js |
| revLit | 15092 | 1 | — | 0230-area.js |
| revTo3d | 15093 | 25 | — | 0230-area.js |
| revHint | 15120 | 13 | — | 0230-area.js |
| revReady | 15135 | 7 | — | 0230-area.js |
| buildShapes | 15146 | 27 | — | 0230-area.js |
| buildShapes2d | 15173 | 1 | — | 0230-area.js |
| drawShape2d | 15176 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15188 | 23 | — | 0230-area.js |
| areaG | 15211 | 1 | — | 0230-area.js |
| areaTyped | 15215 | 1 | — | 0230-area.js |
| areaPairChanged | 15216 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15288 | 16 | — | 0230-area.js |
| findCrossings | 15308 | 35 | — | 0230-area.js |
| crossingsOver | 15346 | 12 | — | 0230-area.js |
| niceNumber | 15360 | 14 | — | 0230-area.js |
| short | 15374 | 1 | — | 0230-area.js |
| numberPart | 15376 | 4 | — | 0230-area.js |
| splitRoots | 15381 | 8 | — | 0230-area.js |
| computeArea | 15392 | 11 | — | 0230-area.js |
| areaNotDrawn | 15404 | 10 | — | 0230-area.js |
| areaKey | 15415 | 4 | — | 0230-area.js |
| showAreaMode | 15419 | 7 | — | 0230-area.js |
| setAreaMode | 15426 | 11 | — | 0230-area.js |
| revealArea | 15438 | 9 | — | 0230-area.js |
| computeAreaOnly | 15448 | 75 | — | 0230-area.js |
| seriesY | 15525 | 11 | — | 0230-area.js |
| drawArea | 15536 | 88 | — | 0230-area.js |
| fmtK | 15625 | 5 | — | 0230-area.js |
| revState | 15631 | 4 | — | 0230-area.js |
| revUndoable | 15635 | 12 | — | 0230-area.js |
| revRestore | 15647 | 7 | — | 0230-area.js |
| revOpen | 15655 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15674 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15675 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15677 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15682 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15694 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15697 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15712 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15746 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15753 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15761 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15782 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15792 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15796 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15851 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15853 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15991 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16018 | 79 | — | 0240-solids-of-revolution.js |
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
| computeCurveSolid | 16578 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16743 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16761 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16764 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16788 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16808 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16815 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16840 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16853 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16919 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17032 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17067 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17080 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17110 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17132 | 1 | — | 0260-volume.js |
| shapeTo3d | 17134 | 7 | — | 0260-volume.js |
| buildVolume3d | 17141 | 143 | — | 0260-volume.js |
| volumeAuto | 17286 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17298 | 6 | — | 0260-volume.js |
| drawSphere | 17306 | 26 | — | 0260-volume.js |
| clearVolume | 17333 | 8 | — | 0260-volume.js |
| setVolumeShade | 17343 | 15 | — | 0260-volume.js |
| solidNow | 17366 | 7 | — | 0260-volume.js |
| showSolidValues | 17373 | 17 | — | 0260-volume.js |
| solidRefresh | 17391 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17396 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17403 | 30 | — | 0260-volume.js |
| volumeSetup | 17434 | 10 | — | 0260-volume.js |
| realRegion | 17454 | 10 | — | 0260-volume.js |
| findRealRegion | 17464 | 58 | — | 0260-volume.js |
| signChanges | 17523 | 9 | — | 0260-volume.js |
| polar | 17532 | 1 | — | 0260-volume.js |
| regionExpr | 17535 | 6 | — | 0260-volume.js |
| regionNumeric | 17543 | 10 | — | 0260-volume.js |
| regionDigits | 17554 | 1 | — | 0260-volume.js |
| regionExact | 17560 | 1 | — | 0260-volume.js |
| regionIntegral | 17563 | 9 | — | 0260-volume.js |
| aboutValue | 17573 | 1 | — | 0260-volume.js |
| computeVolume | 17576 | 32 | — | 0260-volume.js |
| encOffer | 17611 | 9 | — | 0260-volume.js |
| computeSurface | 17622 | 64 | — | 0260-volume.js |
| encD | 17709 | 1 | — | 0260-volume.js |
| encGrid | 17711 | 5 | — | 0260-volume.js |
| encParts | 17717 | 22 | — | 0260-volume.js |
| encEdge | 17741 | 14 | — | 0260-volume.js |
| nearSimples | 17756 | 12 | — | 0260-volume.js |
| nearSimple | 17768 | 1 | — | 0260-volume.js |
| shiftSq | 17770 | 1 | — | 0260-volume.js |
| encValues | 17772 | 1 | — | 0260-volume.js |
| encRound | 17774 | 39 | — | 0260-volume.js |
| encRect | 17815 | 33 | — | 0260-volume.js |
| encSum | 17850 | 28 | — | 0260-volume.js |
| encNumeric | 17880 | 6 | — | 0260-volume.js |
| encText | 17887 | 12 | — | 0260-volume.js |
| encExpr | 17901 | 13 | — | 0260-volume.js |
| encIntegral | 17916 | 20 | — | 0260-volume.js |
| encRegion | 17939 | 34 | — | 0260-volume.js |
| computeEnclosed | 17974 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18064 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18065 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18078 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18090 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18111 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18113 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18213 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18286 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18303 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18303 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18305 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18312 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18327 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18335 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18341 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18375 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18385 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18397 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18481 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18487 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18496 | 12 | — | 0270-regions-given-by-formulas.js |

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
| refineClips | 20003 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20061 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20064 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20093 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20171 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20202 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20243 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20288 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20295 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20301 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20310 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20315 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20321 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20322 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20323 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20327 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20328 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20329 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20337 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20389 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20413 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20470 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20500 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20531 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20555 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20562 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20617 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20624 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20835 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20854 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20897 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20900 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20901 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20903 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20907 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20913 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21028 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21077 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21097 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21232 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21245 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21302 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21423 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21588 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21631 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21831 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21852 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21854 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21865 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21884 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21915 | 1 | — | 0310-3d-plot-3.js |
| pp | 21917 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21920 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21927 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21937 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21944 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21982 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22022 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22030 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22037 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22067 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22069 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22076 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22093 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22107 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22182 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22297 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22367 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22396 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22449 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22474 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22533 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22545 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22797 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22801 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23584 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23597 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23618 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23649 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23869 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23870 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23872 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23881 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23882 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23884 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23887 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23888 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23894 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23905 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23906 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23919 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23952 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23966 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23986 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24009 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24033 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24054 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24069 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24089 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24115 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24125 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24149 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24162 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24188 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24725 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24731 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24733 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24752 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24810 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24814 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24820 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24828 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24840 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25044 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25047 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25050 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25051 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25052 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25078 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25085 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25097 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25106 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25126 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25149 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25155 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25159 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25178 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25216 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25260 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25294 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25296 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25297 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25303 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25305 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25317 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25330 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25342 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25353 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25372 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25385 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25407 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25414 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25426 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25431 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25476 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25504 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25519 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25556 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25624 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25844 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25869 | 14 | — | 0380-user-definitions.js |
| noteNames | 25884 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25900 | 27 | — | 0380-user-definitions.js |
| renameDef | 25931 | 9 | — | 0380-user-definitions.js |
| defsNow | 25941 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25947 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25963 | 1 | — | 0380-user-definitions.js |
| openDefs | 25964 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26108 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26116 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26135 | 9 | — | 0390-exchange-rates.js |
| openRates | 26144 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26178 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26188 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26189 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26198 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26209 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26219 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26263 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26284 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26296 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26309 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26322 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26323 | 28 | — | 0400-history-search-selection.js |
| selKey | 26356 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26357 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26381 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26406 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26414 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26443 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26451 | 12 | — | 0400-history-search-selection.js |
| selMore | 26463 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26536 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26541 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26553 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26554 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26570 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26579 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26604 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26629 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26643 | 7 | — | 0410-memory-keys.js |
| showMemory | 26650 | 9 | — | 0410-memory-keys.js |
| memOp | 26665 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26682 | 3 | — | 0410-memory-keys.js |
| memAdd | 26685 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26736 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26753 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26763 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26769 | 5 | — | 0420-what-is-new.js |
| closeNews | 26776 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26777 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26822 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26845 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26846 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26849 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26860 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26862 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26891 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26901 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26906 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26915 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26965 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26967 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26983 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26992 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27001 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27019 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27041 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27059 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27068 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27085 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27088 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27094 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27103 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27113 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27124 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27148 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27169 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27170 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27184 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27190 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27196 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27211 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27315 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27322 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27350 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27356 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27365 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27372 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27381 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27386 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27391 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27392 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27393 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27402 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27407 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27418 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27425 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27449 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27452 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27469 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27500 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27507 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27510 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27513 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27517 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27528 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27547 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27766 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27784 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27786 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27794 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27797 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27806 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27813 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27820 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27848 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27849 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27853 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27865 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27879 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27941 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27974 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28065 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28078 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28111 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28174 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28176 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28212 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28245 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28258 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28272 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28333 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28343 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28353 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28456 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28531 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28581 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28654 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28694 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28699 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28705 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28763 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28770 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28772 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28792 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28793 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28794 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28796 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28800 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28846 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28861 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28865 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28871 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28877 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28923 | 1 | — | 0450-conversion.js |
| fuelFrom | 28924 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28927 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28946 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28948 | 5 | — | 0460-statistics-1.js |
| statNum | 28954 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28969 | 5 | — | 0460-statistics-1.js |
| statVal | 28978 | 4 | — | 0460-statistics-1.js |
| statPlain | 28990 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29001 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29013 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29025 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29038 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29045 | 4 | — | 0460-statistics-1.js |
| statMedian | 29055 | 1 | — | 0460-statistics-1.js |
| statSum | 29059 | 5 | — | 0460-statistics-1.js |
| statOne | 29065 | 17 | — | 0460-statistics-1.js |
| allSame | 29085 | 1 | — | 0460-statistics-1.js |
| statLine | 29088 | 17 | — | 0460-statistics-1.js |
| statR2 | 29107 | 10 | — | 0460-statistics-1.js |
| statModels | 29118 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29237 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29247 | 14 | — | 0460-statistics-1.js |
| slipKey | 29289 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29291 | 155 | — | 0460-statistics-1.js |
| importDecode | 29461 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29478 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29499 | 7 | — | 0460-statistics-1.js |
| importParse | 29507 | 33 | — | 0460-statistics-1.js |
| importFailText | 29540 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29551 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29566 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29641 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29665 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29671 | 2 | — | 0460-statistics-1.js |
| noteWord | 29675 | 1 | — | 0460-statistics-1.js |
| noteUses | 29677 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29691 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30362 | 9 | — | 0460-statistics-1.js |
| DISTS | 30372 | 7 | — | 0460-statistics-1.js |
| distCheck | 30381 | 7 | — | 0460-statistics-1.js |
| distPdf | 30389 | 14 | — | 0460-statistics-1.js |
| distMoments | 30424 | 7 | — | 0470-statistics-2.js |
| distRange | 30431 | 8 | — | 0470-statistics-2.js |
| distExpr | 30445 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30462 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30505 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30533 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30549 | 8 | — | 0470-statistics-2.js |
| tickNum | 30557 | 1 | — | 0470-statistics-2.js |
| binStep | 30561 | 10 | — | 0470-statistics-2.js |
| statPoly | 30572 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30593 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30595 | 1 | — | 0470-statistics-2.js |
| statsNow | 30601 | 1 | — | 0470-statistics-2.js |
| statsWith | 30608 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30620 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30643 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30657 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31395 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31782 | 1 | — | 0480-tools-1.js |
| toolMatches | 31783 | 6 | — | 0480-tools-1.js |
| toolTexts | 31794 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31807 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31816 | 4 | — | 0480-tools-1.js |
| toolMoment | 31825 | 1 | — | 0480-tools-1.js |
| toolCopy | 31826 | 1 | — | 0480-tools-1.js |
| toolKeep | 31827 | 1 | — | 0480-tools-1.js |
| toolMemo | 31829 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31830 | 1 | — | 0480-tools-1.js |
| itApi | 31831 | 8 | — | 0480-tools-1.js |
| loadCAD | 31840 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31846 | 4 | — | 0480-tools-1.js |
| cadApi | 31850 | 12 | — | 0480-tools-1.js |
| openCAD | 31862 | 4 | — | 0480-tools-1.js |
| pickCad | 31868 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31893 | 8 | — | 0480-tools-1.js |
| cadArrived | 31901 | 26 | — | 0480-tools-1.js |
| loadAR | 31928 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31931 | 4 | — | 0480-tools-1.js |
| arApi | 31937 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31944 | 3 | — | 0480-tools-1.js |
| loadTech | 31950 | 4 | — | 0480-tools-1.js |
| jsonOf | 31954 | 1 | — | 0480-tools-1.js |
| techApi | 31955 | 23 | — | 0480-tools-1.js |
| openTech | 31978 | 3 | — | 0480-tools-1.js |
| addToolLine | 31983 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31997 | 1 | — | 0480-tools-1.js |
| itKindOf | 32002 | 15 | — | 0480-tools-1.js |
| itWork | 32017 | 4 | — | 0480-tools-1.js |
| itPreview | 32022 | 8 | — | 0480-tools-1.js |
| itCommit | 32031 | 8 | — | 0480-tools-1.js |
| updateItBand | 32042 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32058 | 3 | — | 0480-tools-1.js |
| useTool | 32061 | 11 | — | 0480-tools-1.js |
| toolRow | 32072 | 5 | — | 0480-tools-1.js |
| openTools | 32077 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32143 | 2 | — | 0480-tools-1.js |
| PV | 32146 | 23 | — | 0480-tools-1.js |
| PHYS | 32171 | 144 | — | 0480-tools-1.js |
| sigDigits | 32316 | 8 | — | 0480-tools-1.js |
| sigRound | 32326 | 13 | — | 0480-tools-1.js |
| unitShow | 32340 | 1 | — | 0480-tools-1.js |
| supNum | 32341 | 1 | — | 0480-tools-1.js |
| unitDim | 32344 | 8 | — | 0480-tools-1.js |
| physValue | 32354 | 14 | — | 0480-tools-1.js |
| physParse | 32369 | 6 | — | 0480-tools-1.js |
| physSolve | 32376 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32417 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32618 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32619 | 1 | — | 0480-tools-1.js |
| prRng | 32622 | 5 | — | 0480-tools-1.js |
| prGcd | 32627 | 1 | — | 0480-tools-1.js |
| prQ | 32628 | 1 | — | 0480-tools-1.js |
| prQtext | 32629 | 1 | — | 0480-tools-1.js |
| prPoly | 32632 | 9 | — | 0480-tools-1.js |
| prMake | 32642 | 75 | — | 0480-tools-1.js |
| prSteps | 32718 | 1 | — | 0480-tools-1.js |
| prAsk | 32719 | 6 | — | 0480-tools-1.js |
| prAnswer | 32726 | 8 | — | 0480-tools-1.js |
| prParts | 32735 | 7 | — | 0480-tools-1.js |
| prJudge | 32743 | 23 | — | 0480-tools-1.js |
| prHint | 32767 | 11 | — | 0480-tools-1.js |
| prRedo | 32778 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32779 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32780 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32784 | 2 | — | 0480-tools-1.js |
| prIsIT | 32786 | 1 | — | 0480-tools-1.js |
| prSub | 32787 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32788 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32789 | 76 | — | 0480-tools-1.js |
| prAskIT | 32865 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32891 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32903 | 18 | — | 0480-tools-1.js |
| prHintIT | 32922 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32950 | 32 | — | 0480-tools-1.js |
| itGoName | 33098 | 6 | — | 0490-tools-2.js |
| itGo | 33104 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33109 | 23 | — | 0490-tools-2.js |
| openITIndex | 33132 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33146 | 13 | — | 0490-tools-2.js |
| prPrint | 33159 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33169 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33279 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33363 | 1 | — | 0490-tools-2.js |
| cardOf | 33372 | 1 | — | 0490-tools-2.js |
| levelName | 33373 | 1 | — | 0490-tools-2.js |
| openLearn | 33374 | 30 | — | 0490-tools-2.js |
| cardGraph | 33405 | 34 | — | 0490-tools-2.js |
| cardExample | 33443 | 18 | — | 0490-tools-2.js |
| cardSection | 33461 | 1 | — | 0490-tools-2.js |
| symLearned | 33478 | 1 | — | 0490-tools-2.js |
| symDictInto | 33479 | 26 | — | 0490-tools-2.js |
| symExample | 33509 | 7 | — | 0490-tools-2.js |
| symSlider | 33517 | 25 | — | 0490-tools-2.js |
| openSymCard | 33543 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33570 | 33 | — | 0490-tools-2.js |
| openCard | 33604 | 34 | — | 0490-tools-2.js |
| autoArgs | 33639 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33649 | 27 | — | 0490-tools-2.js |
| keyWhere | 33680 | 8 | — | 0490-tools-2.js |
| howShown | 33688 | 1 | — | 0490-tools-2.js |
| howGo | 33689 | 1 | — | 0490-tools-2.js |
| howRow | 33690 | 9 | — | 0490-tools-2.js |
| cardForLine | 33700 | 24 | — | 0490-tools-2.js |
| cardKeys | 33725 | 1 | — | 0490-tools-2.js |
| cardHow | 33730 | 7 | — | 0490-tools-2.js |
| lsE | 33738 | 1 | — | 0490-tools-2.js |
| lsS | 33739 | 1 | — | 0490-tools-2.js |
| ownText | 33741 | 1 | — | 0490-tools-2.js |
| lessonFill | 33752 | 10 | — | 0490-tools-2.js |
| prHow | 33764 | 1 | — | 0490-tools-2.js |
| unitSheet | 33767 | 10 | — | 0490-tools-2.js |
| newestLine | 33780 | 1 | — | 0490-tools-2.js |
| openToolId | 33781 | 1 | — | 0490-tools-2.js |
| open3dTry | 33782 | 7 | — | 0490-tools-2.js |
| needLine | 33789 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33790 | 36 | — | 0490-tools-2.js |
| openAppCard | 33826 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33845 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33850 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33858 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33870 | 8 | — | 0500-lists.js |
| openLists | 33878 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33888 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33955 | 2 | — | 0510-result-actions.js |
| copyActs | 33957 | 1 | — | 0510-result-actions.js |
| valueSheet | 33958 | 6 | — | 0510-result-actions.js |
| resultSheet | 33972 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33985 | 7 | — | 0510-result-actions.js |
| keepResult | 33999 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34172 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34377 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34414 | 11 | — | 0520-settings.js |
| fitBar | 34431 | 8 | — | 0520-settings.js |
| fitEntry | 34449 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34465 | 10 | — | 0520-settings.js |
| precisionSheet | 34476 | 14 | — | 0520-settings.js |
| cycle | 34490 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34516 | 5 | — | 0530-about.js |
| shareApp | 34522 | 6 | — | 0530-about.js |
| sendFeedback | 34530 | 9 | — | 0530-about.js |
| openAbout | 34539 | 51 | — | 0530-about.js |
| loadLicenses | 34591 | 10 | — | 0530-about.js |
| openLicenses | 34601 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34631 | 1 | — | 0540-pro.js |
| proPrompt | 34637 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34674 | 5 | — | 0540-pro.js |
| openTerms | 34682 | 1 | — | 0540-pro.js |
| cautionLine | 34688 | 4 | — | 0540-pro.js |
| joinSentences | 34693 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34698 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34710 | 1 | — | 0540-pro.js |
| PRO_LINE | 34712 | 24 | — | 0540-pro.js |
| PRO_INFO | 34737 | 32 | — | 0540-pro.js |
| proFeatures | 34773 | 7 | — | 0540-pro.js |
| proIco | 34803 | 6 | — | 0540-pro.js |
| freeFeatures | 34810 | 6 | — | 0540-pro.js |
| openPro | 34816 | 7 | — | 0540-pro.js |
| proStrip | 34827 | 18 | — | 0540-pro.js |
| fillPro | 34845 | 78 | — | 0540-pro.js |
| buyPro | 34923 | 4 | — | 0540-pro.js |
| restorePro | 34927 | 5 | — | 0540-pro.js |
| proChanged | 34933 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34949 | 30 | — | 0550-export.js |
| plainNumber | 34984 | 4 | — | 0550-export.js |
| clearHistImport | 34996 | 4 | histImport | 0550-export.js |
| importHistory | 35000 | 6 | histImport | 0550-export.js |
| csvContext | 35021 | 6 | — | 0550-export.js |
| readContext | 35027 | 13 | — | 0550-export.js |
| mapSnapshot | 35040 | 1 | — | 0550-export.js |
| fitFormOk | 35045 | 1 | — | 0550-export.js |
| histArith | 35051 | 28 | — | 0550-export.js |
| histValueOk | 35079 | 1 | — | 0550-export.js |
| histDec | 35087 | 1 | — | 0550-export.js |
| histKindCell | 35095 | 1 | — | 0550-export.js |
| histValueCell | 35102 | 1 | — | 0550-export.js |
| histSolFits | 35105 | 9 | — | 0550-export.js |
| histValueFits | 35117 | 21 | — | 0550-export.js |
| histToolFromFile | 35142 | 15 | — | 0550-export.js |
| histKeyExpr | 35158 | 1 | — | 0550-export.js |
| histFromComma | 35160 | 7 | — | 0550-export.js |
| histFromFile | 35171 | 6 | — | 0550-export.js |
| histExprFromFile | 35180 | 4 | — | 0550-export.js |
| histMinute | 35186 | 1 | — | 0550-export.js |
| histFileSame | 35199 | 23 | — | 0550-export.js |
| histAnswerKey | 35225 | 6 | — | 0550-export.js |
| histSameLine | 35234 | 2 | — | 0550-export.js |
| renumberRead | 35240 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35255 | 6 | — | 0550-export.js |
| parseHistoryFile | 35262 | 91 | — | 0550-export.js |
| histCsvKey | 35378 | 1 | — | 0550-export.js |
| readHistoryFile | 35387 | 85 | histPinned | 0550-export.js |
| historyFileText | 35476 | 1 | — | 0550-export.js |
| exportHistory | 35479 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35510 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35515 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35523 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35533 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35539 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35548 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35566 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35596 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35619 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35626 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35661 | 7 | — | 0570-back-pause.js |
| resetKeys | 35672 | 5 | — | 0570-back-pause.js |
| resetSheet | 35677 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35702 | 12 | — | 0570-back-pause.js |
| undoReady | 35716 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35720 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35722 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35725 | 7 | — | 0570-back-pause.js |
| resetAll | 35732 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35762 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35771 | 23 | — | 0570-back-pause.js |
| defsOf | 35794 | 1 | — | 0570-back-pause.js |
| namesGone | 35796 | 10 | — | 0570-back-pause.js |
| putBackLater | 35809 | 7 | — | 0570-back-pause.js |
| lostSheet | 35818 | 10 | — | 0570-back-pause.js |
| resetUndo | 35828 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35889 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35898 | 4 | — | 0570-back-pause.js |
| plainObj | 35902 | 1 | — | 0570-back-pause.js |
| keptInner | 35904 | 1 | — | 0570-back-pause.js |
| nameOk | 35906 | 1 | — | 0570-back-pause.js |
| textOk | 35907 | 1 | — | 0570-back-pause.js |
| defVarOk | 35908 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35909 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35912 | 2 | — | 0570-back-pause.js |
| backupValue | 35915 | 57 | — | 0570-back-pause.js |
| backupCheck | 35975 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36024 | 4 | — | 0570-back-pause.js |
| utf8Size | 36049 | 10 | — | 0570-back-pause.js |
| megabytes | 36059 | 1 | — | 0570-back-pause.js |
| groupedInt | 36060 | 1 | — | 0570-back-pause.js |
| backupOver | 36062 | 35 | — | 0570-back-pause.js |
| backupData | 36098 | 24 | — | 0570-back-pause.js |
| backupExport | 36122 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36159 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36173 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36191 | 13 | — | 0570-back-pause.js |
| backupArrived | 36205 | 7 | — | 0570-back-pause.js |
| backupSheet | 36213 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36243 | 1 | — | 0570-back-pause.js |
| defineEach | 36245 | 12 | — | 0570-back-pause.js |
| backupApply | 36257 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36308 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36309 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36342 | 3 | — | 0580-boot.js |
| activeSkin | 36345 | 1 | — | 0580-boot.js |
| skinFace | 36347 | 6 | — | 0580-boot.js |
| openSettingAt | 36354 | 8 | — | 0580-boot.js |
| openThemes | 36363 | 5 | — | 0580-boot.js |
| closeSkinTip | 36373 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36374 | 21 | skinTip | 0580-boot.js |
| tellBars | 36398 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36408 | 7 | — | 0580-boot.js |
| addKeyHint | 36416 | 4 | — | 0580-boot.js |
| syncKeyHints | 36420 | 6 | — | 0580-boot.js |
| fitKeyHints | 36428 | 13 | — | 0580-boot.js |
| applyTheme | 36442 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36473 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36497 | 20 | — | 0580-boot.js |
| chooseLanguage | 36520 | 5 | — | 0580-boot.js |
| langAutoLabel | 36526 | 5 | — | 0580-boot.js |
| langAutoNote | 36531 | 1 | — | 0580-boot.js |
| setLanguage | 36532 | 25 | — | 0580-boot.js |
| boot | 36581 | 28 | — | 0580-boot.js |
| startupMark | 36614 | 8 | — | 0580-boot.js |
| startEngine | 36622 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
