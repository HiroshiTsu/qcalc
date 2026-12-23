# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,780、ページの関数の一番上の関数 1,634、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22874 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30736 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29770 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24261 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5095 | 264 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22618 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25697 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27641 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13506 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31488 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34291 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16428 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24913 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21704 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32536 | 193 | tools | 0480-tools-1.js |
| openWhole | 8860 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19022 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20697 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19788 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16651 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21496 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11220 | 157 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29370 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32289 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16171 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17214 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26037 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4574 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15924 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14204 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11386 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1730 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2720 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27875 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1597 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10590 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1737 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2225 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2461 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26207 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7989 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2685 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26335 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29643 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1734 | 48 | 2 | keepLine, releaseKept |
| histSel | 1712 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1739 | 7 | 2 | liveCell, liveCellOff |
| page | 2021 | 7 | 2 | setPage, settingsChanged |
| sugData | 12325 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1714 | 5 | 2 | memAdd, memOp |
| backupTip | 36407 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1712 | 4 | 2 | closeNews, showNews |
| fromBand | 1740 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5064 | 4 | 2 | commit, commitWork |
| ansLater | 556 | 3 | 2 | ansAgain, ansBack |
| committing | 5064 | 3 | 2 | commit, commitWork |
| skinTip | 36472 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1712 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1739 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1810 | 2 | 2 | autoFold, foldKeys |
| refitT | 774 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 855 | 1 | 2 | openSettings, saveSettings |
| livePending | 1738 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5064 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11763 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12325 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35117 | 1 | 2 | clearHistImport, importHistory |
| S | 823 | 81 | 1 | openSettings |
| NF | 894 | 44 | 1 | applyNumFmt |
| commaMode | 894 | 35 | 1 | applyNumFmt |
| engineReady | 3351 | 11 | 1 | startEngine |
| ansNos | 1614 | 9 | 1 | setAnsNos |
| PRO | 1163 | 6 | 1 | proChanged |
| keysFolded | 2269 | 6 | 1 | foldKeys |
| dualKeys | 2225 | 5 | 1 | applyDualKeys |
| histTouching | 1753 | 4 | 1 | histTouchEnd |
| rpnKeys | 2180 | 4 | 1 | buildKeypad |
| digitsSeen | 27079 | 4 | 1 | digitsMark |
| histReveal | 1743 | 3 | 1 | revealHistLine |
| pinch | 1870 | 3 | 1 | bindPinch |
| engineName | 34630 | 3 | 1 | startEngine |
| toastTimer | 346 | 2 | 1 | toast |
| ansFromPage | 566 | 2 | 1 | setAnsFromPage |
| liveRes | 1738 | 2 | 1 | showPreview |
| progEl | 2397 | 2 | 1 | progBand |
| previewTimer | 3351 | 2 | 1 | exprChanged |
| busyTimer | 5064 | 2 | 1 | commitWork |
| flashTimer | 5380 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 774 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 4 | — | 0020-helpers.js |
| copyText | 389 | 4 | — | 0020-helpers.js |
| openUrl | 393 | 4 | — | 0020-helpers.js |
| manualLang | 407 | 1 | — | 0020-helpers.js |
| manualUrl | 408 | 1 | — | 0020-helpers.js |
| manualPdf | 409 | 1 | — | 0020-helpers.js |
| loadManual | 410 | 11 | — | 0020-helpers.js |
| openManualWeb | 422 | 4 | — | 0020-helpers.js |
| openManual | 427 | 13 | — | 0020-helpers.js |
| renderManual | 440 | 32 | — | 0020-helpers.js |
| manualGo | 472 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 572 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 752 | 1 | — | 0040-settings.js |
| clampText | 753 | 1 | — | 0040-settings.js |
| textFactor | 754 | 1 | — | 0040-settings.js |
| textScale | 755 | 1 | — | 0040-settings.js |
| histScale | 756 | 1 | — | 0040-settings.js |
| wrapMode | 764 | 1 | — | 0040-settings.js |
| wrapChars | 765 | 1 | — | 0040-settings.js |
| applyWrap | 766 | 5 | — | 0040-settings.js |
| applyTextSize | 775 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 791 | 5 | refitT | 0040-settings.js |
| setTextFactor | 798 | 8 | — | 0040-settings.js |
| saveSettings | 856 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 876 | 4 | — | 0050-number-format.js |
| localeFormat | 883 | 11 | — | 0050-number-format.js |
| groupLike | 901 | 14 | — | 0050-number-format.js |
| applyNumFmt | 916 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 948 | 14 | — | 0050-number-format.js |
| isDigit | 962 | 1 | — | 0050-number-format.js |
| ungroupDots | 968 | 5 | — | 0050-number-format.js |
| unApart | 976 | 1 | — | 0050-number-format.js |
| toInternal | 977 | 12 | — | 0050-number-format.js |
| basedPoint | 990 | 1 | — | 0050-number-format.js |
| toDisplay | 993 | 1 | — | 0050-number-format.js |
| answerDisplay | 995 | 1 | — | 0050-number-format.js |
| withSigns | 996 | 7 | — | 0050-number-format.js |
| displayed | 1003 | 8 | — | 0050-number-format.js |
| mathSource | 1028 | 13 | — | 0050-number-format.js |
| commaMath | 1042 | 17 | — | 0050-number-format.js |
| decSign | 1060 | 1 | — | 0050-number-format.js |
| digitSpaces | 1072 | 23 | — | 0050-number-format.js |
| groupedRun | 1098 | 11 | — | 0050-number-format.js |
| barsProblem | 1112 | 5 | — | 0050-number-format.js |
| formatProblem | 1118 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1164 | 8 | — | 0060-pro.js |
| proOffered | 1172 | 1 | — | 0060-pro.js |
| hasPro | 1173 | 1 | — | 0060-pro.js |
| proGate | 1244 | 6 | — | 0060-pro.js |
| maxPrecision | 1250 | 1 | — | 0060-pro.js |
| try3dLeft | 1260 | 4 | — | 0060-pro.js |
| can3d | 1264 | 1 | — | 0060-pro.js |
| may3d | 1266 | 1 | — | 0060-pro.js |
| open3dOk | 1268 | 6 | — | 0060-pro.js |
| startTry3d | 1274 | 6 | — | 0060-pro.js |
| endTry3d | 1281 | 7 | — | 0060-pro.js |
| showTry3d | 1288 | 1 | — | 0060-pro.js |
| trycadLeft | 1293 | 1 | — | 0060-pro.js |
| trycadMark | 1297 | 1 | — | 0060-pro.js |
| trycadWasOn | 1298 | 1 | — | 0060-pro.js |
| cadOk | 1299 | 12 | — | 0060-pro.js |
| endTrycad | 1311 | 6 | — | 0060-pro.js |
| left3d | 1319 | 6 | — | 0060-pro.js |
| reviewApi | 1349 | 4 | — | 0060-pro.js |
| reviewRec | 1353 | 1 | — | 0060-pro.js |
| installTime | 1361 | 6 | — | 0060-pro.js |
| reviewWhy | 1368 | 22 | — | 0060-pro.js |
| reviewMoment | 1391 | 6 | — | 0060-pro.js |
| askReview | 1397 | 6 | — | 0060-pro.js |
| reviewNote | 1403 | 1 | — | 0060-pro.js |
| noteUse | 1409 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1414 | 9 | — | 0060-pro.js |
| reviewDone | 1424 | 7 | — | 0060-pro.js |
| decimalsOnly | 1438 | 1 | — | 0060-pro.js |
| optsFor | 1439 | 4 | — | 0060-pro.js |
| addNotes | 1446 | 4 | — | 0060-pro.js |
| exactBeside | 1453 | 4 | — | 0060-pro.js |
| plainerForms | 1457 | 17 | — | 0060-pro.js |
| engineOpts | 1474 | 7 | — | 0060-pro.js |
| timeLimit | 1504 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1522 | 14 | — | 0070-history.js |
| histLineCheck | 1562 | 16 | — | 0070-history.js |
| validAnsNo | 1578 | 1 | — | 0070-history.js |
| histNoOf | 1596 | 1 | — | 0070-history.js |
| numberLines | 1599 | 6 | histNo | 0070-history.js |
| ansSkip | 1613 | 1 | — | 0070-history.js |
| setAnsNos | 1622 | 4 | ansNos | 0070-history.js |
| ansOf | 1628 | 13 | — | 0070-history.js |
| ansFollowHistory | 1643 | 12 | — | 0070-history.js |
| ansNowIndex | 1656 | 6 | — | 0070-history.js |
| ansNowAt | 1663 | 6 | — | 0070-history.js |
| toAsk | 1684 | 1 | — | 0070-history.js |
| askUses | 1685 | 16 | — | 0070-history.js |
| saveHistoryNow | 1702 | 1 | — | 0070-history.js |
| trimHistory | 1705 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1764 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1770 | 1 | — | 0080-elements-1.js |
| histUser | 1771 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1772 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1798 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1813 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1824 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1846 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1852 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1871 | 1 | — | 0080-elements-1.js |
| pinchApply | 1874 | 9 | — | 0080-elements-1.js |
| freezeLong | 1887 | 9 | — | 0080-elements-1.js |
| thawLong | 1896 | 1 | — | 0080-elements-1.js |
| bindPinch | 1897 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2007 | 1 | — | 0080-elements-1.js |
| makeKey | 2046 | 44 | — | 0080-elements-1.js |
| bindPress | 2093 | 26 | — | 0080-elements-1.js |
| openVarPop | 2122 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2136 | 1 | — | 0080-elements-1.js |
| symPage | 2140 | 23 | — | 0080-elements-1.js |
| symFields | 2164 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2181 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2227 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2250 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2251 | 12 | — | 0080-elements-1.js |
| foldKeys | 2270 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2286 | 35 | — | 0080-elements-1.js |
| setPage | 2321 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2334 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2347 | 9 | — | 0080-elements-1.js |
| progOn | 2367 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2368 | 4 | — | 0080-elements-1.js |
| progType | 2373 | 7 | — | 0080-elements-1.js |
| progInt | 2381 | 5 | — | 0080-elements-1.js |
| progParts | 2386 | 11 | — | 0080-elements-1.js |
| progBand | 2398 | 10 | progEl | 0080-elements-1.js |
| progSave | 2408 | 1 | — | 0080-elements-1.js |
| rpnClean | 2424 | 10 | — | 0080-elements-1.js |
| rpnItem | 2435 | 8 | — | 0080-elements-1.js |
| rpnLine | 2444 | 1 | — | 0080-elements-1.js |
| rpnFill | 2446 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2453 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2460 | 1 | — | 0080-elements-1.js |
| rpnSave | 2462 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2463 | 1 | — | 0080-elements-1.js |
| rpnKey | 2467 | 7 | — | 0080-elements-1.js |
| rpnArg | 2477 | 14 | — | 0080-elements-1.js |
| rpnWork | 2494 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2504 | 1 | — | 0080-elements-1.js |
| rpnTake | 2505 | 15 | — | 0080-elements-1.js |
| rpnOp | 2520 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2545 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2556 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2567 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2573 | 7 | — | 0080-elements-1.js |
| rpnShown | 2584 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2597 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2628 | 6 | — | 0080-elements-1.js |
| progRefresh | 2635 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2640 | 37 | — | 0080-elements-1.js |
| offerUndo | 2686 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2691 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2709 | 8 | — | 0080-elements-1.js |
| tgt | 2721 | 1 | — | 0080-elements-1.js |
| targetChanged | 2722 | 1 | — | 0080-elements-1.js |
| boxSelected | 2724 | 1 | — | 0080-elements-1.js |
| insert | 2725 | 32 | — | 0080-elements-1.js |
| naturalKey | 2762 | 17 | — | 0080-elements-1.js |
| naturalMove | 2781 | 11 | — | 0080-elements-1.js |
| mlOn | 2799 | 1 | — | 0080-elements-1.js |
| mlSetup | 2810 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2839 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2841 | 1 | — | 0080-elements-1.js |
| mlFromField | 2844 | 12 | — | 0080-elements-1.js |
| mlChanged | 2857 | 12 | — | 0080-elements-1.js |
| mlWords | 2870 | 5 | — | 0080-elements-1.js |
| mlTeX | 2880 | 15 | — | 0080-elements-1.js |
| mlInsert | 2896 | 11 | — | 0080-elements-1.js |
| mlAction | 2908 | 9 | — | 0080-elements-1.js |
| action | 2917 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3007 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3125 | 14 | — | 0080-elements-1.js |
| autosize | 3139 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3161 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3168 | 15 | — | 0080-elements-1.js |
| revealX | 3183 | 15 | — | 0080-elements-1.js |
| focusExpr | 3198 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3216 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3256 | 1 | — | 0086-key-modes.js |
| kmParen | 3258 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3264 | 5 | — | 0086-key-modes.js |
| kmPlace | 3271 | 4 | — | 0086-key-modes.js |
| kmBuild | 3275 | 15 | — | 0086-key-modes.js |
| kmSet | 3290 | 4 | — | 0086-key-modes.js |
| kmSync | 3295 | 18 | — | 0086-key-modes.js |
| kmLeave | 3314 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3318 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3334 | 7 | — | 0090-elements-2.js |
| normalizeField | 3341 | 7 | — | 0090-elements-2.js |
| noteField | 3358 | 9 | — | 0090-elements-2.js |
| stepField | 3367 | 13 | — | 0090-elements-2.js |
| syncTyping | 3382 | 1 | — | 0090-elements-2.js |
| exprChanged | 3383 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3404 | 1 | — | 0090-elements-2.js |
| asRead | 3405 | 1 | — | 0090-elements-2.js |
| treeProblem | 3407 | 16 | — | 0090-elements-2.js |
| isOpen | 3424 | 1 | — | 0090-elements-2.js |
| updateMathView | 3428 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3458 | 8 | — | 0090-elements-2.js |
| mathMarks | 3469 | 9 | — | 0090-elements-2.js |
| naturalSource | 3481 | 8 | — | 0090-elements-2.js |
| revealAt | 3489 | 10 | — | 0090-elements-2.js |
| revealIn | 3500 | 5 | — | 0090-elements-2.js |
| inputNotes | 3537 | 74 | — | 0090-elements-2.js |
| withNotes | 3613 | 10 | — | 0090-elements-2.js |
| previewFor | 3625 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3650 | 9 | — | 0090-elements-2.js |
| previewRefs | 3662 | 9 | — | 0090-elements-2.js |
| runPreview | 3671 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3708 | 16 | — | 0090-elements-2.js |
| shownText | 3725 | 6 | — | 0090-elements-2.js |
| displayResult | 3731 | 6 | — | 0090-elements-2.js |
| copyResultText | 3739 | 5 | — | 0090-elements-2.js |
| latexOf | 3747 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3781 | 20 | — | 0090-elements-2.js |
| ungroupText | 3803 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3809 | 4 | — | 0090-elements-2.js |
| resultText | 3813 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3824 | 40 | — | 0090-elements-2.js |
| supText | 3877 | 1 | — | 0090-elements-2.js |
| topApprox | 3879 | 13 | — | 0090-elements-2.js |
| resultLines | 3893 | 7 | — | 0090-elements-2.js |
| hasUnits | 3901 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3907 | 7 | — | 0090-elements-2.js |
| numberNodes | 3917 | 41 | — | 0090-elements-2.js |
| plainInto | 3959 | 14 | — | 0090-elements-2.js |
| groupText | 3979 | 14 | — | 0090-elements-2.js |
| mathWords | 3997 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4061 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4092 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4129 | 7 | — | 0090-elements-2.js |
| showResult | 4136 | 20 | — | 0090-elements-2.js |
| showReply | 4156 | 1 | — | 0090-elements-2.js |
| fitLines | 4159 | 33 | — | 0090-elements-2.js |
| isMathWord | 4195 | 1 | — | 0090-elements-2.js |
| mathResult | 4198 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4338 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4339 | 6 | — | 0090-elements-2.js |
| localMessage | 4345 | 13 | — | 0090-elements-2.js |
| sayable | 4366 | 1 | — | 0090-elements-2.js |
| POLE | 4367 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4368 | 1 | — | 0090-elements-2.js |
| typedCall | 4370 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4374 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4385 | 1 | — | 0100-giac-1.js |
| casKind | 4389 | 4 | — | 0100-giac-1.js |
| lateReply | 4393 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4395 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4406 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4407 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4417 | 7 | — | 0100-giac-1.js |
| casHint | 4425 | 13 | — | 0100-giac-1.js |
| casLoad | 4441 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4445 | 9 | — | 0100-giac-1.js |
| casFailText | 4456 | 1 | — | 0100-giac-1.js |
| casPlain | 4463 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4464 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4469 | 6 | — | 0100-giac-1.js |
| casChecks | 4478 | 1 | — | 0100-giac-1.js |
| casSame | 4479 | 1 | — | 0100-giac-1.js |
| casClose | 4479 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4480 | 1 | — | 0100-giac-1.js |
| casCheck | 4480 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4487 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4517 | 21 | — | 0100-giac-1.js |
| casAngled | 4543 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4549 | 12 | — | 0100-giac-1.js |
| casSigned | 4564 | 9 | — | 0100-giac-1.js |
| casTry | 4574 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4720 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4743 | 64 | — | 0100-giac-1.js |
| whyNone | 4808 | 6 | — | 0100-giac-1.js |
| topArgs | 4815 | 10 | — | 0100-giac-1.js |
| orderNote | 4827 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4830 | 1 | — | 0100-giac-1.js |
| engineForm | 4831 | 1 | — | 0100-giac-1.js |
| exactAgain | 4842 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4853 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4891 | 15 | — | 0100-giac-1.js |
| quantityName | 4906 | 1 | — | 0100-giac-1.js |
| dimText | 4908 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4920 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4925 | 25 | — | 0100-giac-1.js |
| showPreview | 4958 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4970 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4971 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4972 | 36 | — | 0100-giac-1.js |
| inchHint | 5011 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5022 | 1 | — | 0100-giac-1.js |
| symbolNote | 5025 | 20 | — | 0100-giac-1.js |
| inchNote | 5045 | 11 | — | 0100-giac-1.js |
| cutMessage | 5057 | 6 | — | 0100-giac-1.js |
| commit | 5076 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5092 | 3 | — | 0100-giac-1.js |
| commitWork | 5095 | 264 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5374 | 1 | — | 0100-giac-1.js |
| keptStale | 5375 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5377 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5381 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5388 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5434 | 19 | — | 0100-giac-1.js |
| releaseKept | 5455 | 31 | kept | 0100-giac-1.js |
| keptCut | 5492 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5543 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5567 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5577 | 16 | — | 0100-giac-1.js |
| definitionMade | 5593 | 24 | — | 0100-giac-1.js |
| setInput | 5617 | 11 | — | 0100-giac-1.js |
| hasAns | 5634 | 1 | — | 0110-giac-2.js |
| ansResolved | 5635 | 14 | — | 0110-giac-2.js |
| ansAgain | 5654 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5678 | 7 | — | 0110-giac-2.js |
| announce | 5710 | 7 | — | 0110-giac-2.js |
| formBoxes | 5743 | 1 | — | 0110-giac-2.js |
| cfRow | 5745 | 1 | — | 0110-giac-2.js |
| cfCol | 5746 | 1 | — | 0110-giac-2.js |
| cfOp | 5747 | 1 | — | 0110-giac-2.js |
| cfBig | 5748 | 1 | — | 0110-giac-2.js |
| cfT | 5749 | 1 | — | 0110-giac-2.js |
| cfLbl | 5750 | 1 | — | 0110-giac-2.js |
| textWidth | 5850 | 1 | — | 0110-giac-2.js |
| cfTeX | 5852 | 1 | — | 0110-giac-2.js |
| renderTeX | 5853 | 4 | — | 0110-giac-2.js |
| scanBox | 5861 | 11 | — | 0110-giac-2.js |
| boxText | 5873 | 5 | — | 0110-giac-2.js |
| isName | 5878 | 1 | — | 0110-giac-2.js |
| asUnknown | 5881 | 5 | — | 0110-giac-2.js |
| formUnknown | 5889 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5891 | 9 | — | 0110-giac-2.js |
| formVar | 5901 | 5 | — | 0110-giac-2.js |
| formValue | 5906 | 10 | — | 0110-giac-2.js |
| eqNames | 5917 | 4 | — | 0110-giac-2.js |
| countEq | 5921 | 1 | — | 0110-giac-2.js |
| formProblems | 5923 | 36 | — | 0110-giac-2.js |
| formMissing | 5960 | 9 | — | 0110-giac-2.js |
| openForm | 5970 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6093 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6155 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6179 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6229 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6233 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6268 | 7 | — | 0110-giac-2.js |
| showCellPos | 6275 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6280 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6308 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6318 | 1 | — | 0110-giac-2.js |
| buildEquations | 6319 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6353 | 2 | — | 0110-giac-2.js |
| removeEquation | 6355 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6366 | 6 | — | 0110-giac-2.js |
| eqSide | 6373 | 5 | — | 0110-giac-2.js |
| solveExpr | 6378 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6392 | 4 | — | 0110-giac-2.js |
| closeForm | 6396 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6408 | 4 | — | 0110-giac-2.js |
| focusBox | 6415 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6424 | 11 | — | 0110-giac-2.js |
| formEnter | 6438 | 17 | — | 0110-giac-2.js |
| formChanged | 6455 | 68 | — | 0110-giac-2.js |
| revealResult | 6527 | 14 | — | 0110-giac-2.js |
| formInsert | 6542 | 17 | — | 0110-giac-2.js |
| formCalculate | 6559 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6592 | 8 | — | 0110-giac-2.js |
| formRestore | 6600 | 8 | — | 0110-giac-2.js |
| formRemember | 6609 | 19 | — | 0110-giac-2.js |
| keepDraft | 6631 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6636 | 5 | — | 0110-giac-2.js |
| formStep | 6642 | 14 | — | 0110-giac-2.js |
| formClear | 6656 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6667 | 23 | — | 0110-giac-2.js |
| matrixCells | 6691 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6701 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6714 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6731 | 11 | — | 0110-giac-2.js |
| pasteValue | 6744 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6752 | 10 | — | 0110-giac-2.js |
| pastedValues | 6763 | 12 | — | 0110-giac-2.js |
| pasteText | 6777 | 6 | — | 0110-giac-2.js |
| clipApi | 6786 | 1 | — | 0110-giac-2.js |
| clipShow | 6789 | 4 | — | 0110-giac-2.js |
| clipLook | 6793 | 8 | — | 0110-giac-2.js |
| clipPaste | 6801 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6814 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6881 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6890 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6919 | 27 | — | 0110-giac-2.js |
| parseBlock | 6946 | 17 | — | 0110-giac-2.js |
| formPaste | 6963 | 42 | — | 0110-giac-2.js |
| splitTop | 7007 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7018 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7061 | 9 | — | 0110-giac-2.js |
| hasX | 7076 | 1 | — | 0110-giac-2.js |
| r6 | 7077 | 1 | — | 0110-giac-2.js |
| eqVars | 7078 | 4 | — | 0110-giac-2.js |
| formGraphable | 7082 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7102 | 12 | — | 0110-giac-2.js |
| around | 7114 | 1 | — | 0110-giac-2.js |
| pairText | 7115 | 1 | — | 0110-giac-2.js |
| formGraph | 7116 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7200 | 11 | — | 0120-giac-3.js |
| plotSystem | 7212 | 15 | — | 0120-giac-3.js |
| matrixRows | 7238 | 15 | — | 0120-giac-3.js |
| graphRoute | 7253 | 39 | — | 0120-giac-3.js |
| graphOf | 7292 | 23 | — | 0120-giac-3.js |
| graphLabel | 7316 | 2 | — | 0120-giac-3.js |
| plottable | 7323 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7332 | 1 | — | 0120-giac-3.js |
| beforeClose | 7334 | 4 | — | 0120-giac-3.js |
| selectBox | 7340 | 17 | — | 0120-giac-3.js |
| firstPart | 7359 | 1 | — | 0120-giac-3.js |
| referenceParts | 7373 | 1 | — | 0120-giac-3.js |
| referenceText | 7374 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7375 | 1 | — | 0120-giac-3.js |
| lineRefs | 7377 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7378 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7405 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7407 | 20 | — | 0120-giac-3.js |
| putAns | 7430 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7441 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7443 | 1 | — | 0120-giac-3.js |
| rowValue | 7474 | 8 | — | 0120-giac-3.js |
| insertText | 7485 | 1 | — | 0120-giac-3.js |
| wrapValue | 7486 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7489 | 7 | — | 0120-giac-3.js |
| roundHowText | 7497 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7503 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7509 | 1 | — | 0120-giac-3.js |
| sureZeros | 7514 | 5 | — | 0120-giac-3.js |
| farFrom | 7520 | 8 | — | 0120-giac-3.js |
| halfUlp | 7529 | 1 | — | 0120-giac-3.js |
| keptValue | 7537 | 7 | — | 0120-giac-3.js |
| applyUnc | 7546 | 1 | — | 0120-giac-3.js |
| settlePM | 7551 | 1 | — | 0120-giac-3.js |
| settleUnc | 7556 | 22 | — | 0120-giac-3.js |
| pmRight | 7595 | 1 | — | 0120-giac-3.js |
| lossKind | 7596 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7611 | 1 | — | 0120-giac-3.js |
| lossFound | 7614 | 18 | — | 0120-giac-3.js |
| settleLoss | 7634 | 34 | — | 0120-giac-3.js |
| lossPreview | 7670 | 6 | — | 0120-giac-3.js |
| decParts | 7678 | 1 | — | 0120-giac-3.js |
| sigDigits | 7680 | 1 | — | 0120-giac-3.js |
| roundSig | 7682 | 1 | — | 0120-giac-3.js |
| decAgree | 7684 | 1 | — | 0120-giac-3.js |
| curPrecision | 7686 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7690 | 1 | — | 0120-giac-3.js |
| ansBack | 7706 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7724 | 1 | — | 0120-giac-3.js |
| bigGet | 7730 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7733 | 1 | — | 0120-giac-3.js |
| bigTried | 7734 | 1 | — | 0120-giac-3.js |
| hpGet | 7735 | 1 | — | 0120-giac-3.js |
| selUnc | 7739 | 5 | — | 0120-giac-3.js |
| lineUsable | 7745 | 1 | — | 0120-giac-3.js |
| refApprox | 7747 | 6 | — | 0120-giac-3.js |
| refineRefs | 7757 | 36 | — | 0120-giac-3.js |
| askExact | 7799 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7807 | 10 | — | 0120-giac-3.js |
| knowSure | 7819 | 26 | — | 0120-giac-3.js |
| sureRefs | 7846 | 1 | — | 0120-giac-3.js |
| lineAgain | 7852 | 1 | — | 0120-giac-3.js |
| ungrouped | 7853 | 1 | — | 0120-giac-3.js |
| bigExact | 7854 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7895 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7907 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7913 | 4 | — | 0120-giac-3.js |
| insertResult | 7918 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7956 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7965 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7967 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7973 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7974 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7982 | 1 | — | 0120-giac-3.js |
| renderHistory | 7990 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8029 | 4 | — | 0120-giac-3.js |
| drawOlder | 8033 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8048 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8052 | 12 | — | 0120-giac-3.js |
| historyItem | 8065 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8128 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8154 | 16 | — | 0120-giac-3.js |
| oneItems | 8176 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8177 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8178 | 11 | — | 0120-giac-3.js |
| oneLines | 8189 | 14 | — | 0120-giac-3.js |
| edgeFade | 8205 | 6 | — | 0120-giac-3.js |
| fadeSel | 8215 | 1 | — | 0120-giac-3.js |
| fadesIn | 8216 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8229 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8238 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8264 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8315 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8316 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8324 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8358 | 93 | — | 0120-giac-3.js |
| functionOfX | 8454 | 8 | — | 0120-giac-3.js |
| outerParens | 8463 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8482 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8541 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8551 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8561 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8574 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8578 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8590 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8592 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8605 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8608 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8628 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8634 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8635 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8642 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8672 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8673 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8677 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8695 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8813 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8860 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9046 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9108 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9140 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9161 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10275 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10289 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10292 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10298 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10299 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10316 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10320 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10321 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10333 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10343 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10405 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10445 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10574 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10616 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10623 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10624 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10636 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10637 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10638 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10639 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10645 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10671 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10679 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10745 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10787 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10796 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10805 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10814 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10824 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10838 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10854 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10859 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10871 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10872 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10874 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10877 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10883 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10896 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10897 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10899 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10906 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10924 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10935 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10940 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10954 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10969 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10983 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10984 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11033 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11035 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11078 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11096 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11104 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11125 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11126 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11138 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11154 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11188 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11202 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11209 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11210 | 7 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11220 | 157 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11378 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11387 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11405 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11414 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11435 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11441 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11462 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11468 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11478 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11493 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11525 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11530 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11569 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11598 | 17 | — | 0150-a-line-of-the.js |
| panel | 11617 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11662 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11735 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11743 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11764 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11769 | 14 | — | 0160-examples.js |
| runStarter | 11783 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11793 | 1 | — | 0160-examples.js |
| useExample | 11935 | 5 | — | 0160-examples.js |
| openExamples | 11940 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11974 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12014 | 7 | — | 0170-catalogs.js |
| catName | 12058 | 1 | — | 0170-catalogs.js |
| openCatalog | 12177 | 73 | — | 0170-catalogs.js |
| localName | 12255 | 6 | — | 0170-catalogs.js |
| catalogRow | 12261 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12298 | 11 | — | 0170-catalogs.js |
| useItem | 12309 | 5 | — | 0170-catalogs.js |
| unitText | 12351 | 5 | — | 0170-catalogs.js |
| loadSugData | 12356 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12363 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12391 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12407 | 15 | — | 0170-catalogs.js |
| unitsIn | 12424 | 14 | — | 0170-catalogs.js |
| unitNote | 12438 | 1 | — | 0170-catalogs.js |
| conversionChips | 12473 | 13 | — | 0170-catalogs.js |
| nameChips | 12488 | 40 | — | 0170-catalogs.js |
| unitCategory | 12529 | 4 | — | 0170-catalogs.js |
| showSuggest | 12533 | 11 | — | 0170-catalogs.js |
| applySuggest | 12545 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12566 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12608 | 62 | — | 0170-catalogs.js |
| argContext | 12676 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12694 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12730 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12758 | 1 | — | 0180-plot.js |
| topParts | 12760 | 12 | — | 0180-plot.js |
| topEquals | 12773 | 9 | — | 0180-plot.js |
| polarText | 12785 | 1 | — | 0180-plot.js |
| lineItems | 12787 | 28 | — | 0180-plot.js |
| equal2dKey | 12819 | 1 | — | 0180-plot.js |
| equal2dFor | 12820 | 9 | — | 0180-plot.js |
| plotItems | 12829 | 7 | — | 0180-plot.js |
| itemDefines | 12839 | 1 | — | 0180-plot.js |
| boxKind | 12854 | 1 | — | 0180-plot.js |
| tRange | 12856 | 1 | — | 0180-plot.js |
| sampleCurve | 12858 | 27 | — | 0180-plot.js |
| marchCells | 12887 | 48 | — | 0180-plot.js |
| gridAxis | 12935 | 1 | — | 0180-plot.js |
| computeImplicit | 12937 | 50 | — | 0180-plot.js |
| implicitWindow | 12988 | 8 | — | 0180-plot.js |
| shownExpr | 12999 | 1 | — | 0180-plot.js |
| setItems | 13000 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13040 | 1 | — | 0190-sliders.js |
| sliderLetters | 13042 | 10 | — | 0190-sliders.js |
| withSliders | 13053 | 7 | — | 0190-sliders.js |
| sliderOf | 13063 | 9 | — | 0190-sliders.js |
| sliderSet | 13072 | 5 | — | 0190-sliders.js |
| sliderValues | 13077 | 5 | — | 0190-sliders.js |
| sliderShown | 13082 | 1 | — | 0190-sliders.js |
| sliderBox | 13085 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13213 | 22 | — | 0190-sliders.js |
| sliderGif | 13237 | 39 | — | 0190-sliders.js |
| frameWithBand | 13277 | 12 | — | 0190-sliders.js |
| closedCurve | 13291 | 6 | — | 0190-sliders.js |
| selfCrossings | 13303 | 35 | — | 0190-sliders.js |
| crossesItself | 13338 | 38 | — | 0190-sliders.js |
| overlapShare | 13379 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13415 | 1 | — | 0190-sliders.js |
| curveValue | 13416 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13432 | 23 | — | 0190-sliders.js |
| computeCurves | 13455 | 12 | — | 0190-sliders.js |
| curvesBox | 13468 | 8 | — | 0190-sliders.js |
| drawCurves | 13476 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13496 | 10 | — | 0190-sliders.js |
| openPlot | 13506 | 207 | — | 0190-sliders.js |
| openPlotWith | 13721 | 30 | — | 0190-sliders.js |
| askEngine | 13756 | 4 | — | 0190-sliders.js |
| askNumber | 13765 | 4 | — | 0190-sliders.js |
| askText | 13771 | 1 | — | 0190-sliders.js |
| withoutC | 13775 | 8 | — | 0190-sliders.js |
| applyPending | 13784 | 45 | — | 0190-sliders.js |
| compute | 13829 | 98 | — | 0190-sliders.js |
| autoView | 13927 | 50 | — | 0190-sliders.js |
| ctlRoom | 13978 | 4 | — | 0190-sliders.js |
| withoutRoom | 13983 | 5 | — | 0190-sliders.js |
| gifRoom | 13989 | 5 | — | 0190-sliders.js |
| niceStep | 13994 | 6 | — | 0190-sliders.js |
| fmt | 14001 | 7 | — | 0190-sliders.js |
| gridValues | 14010 | 8 | — | 0190-sliders.js |
| viewOk | 14019 | 4 | — | 0190-sliders.js |
| draw | 14023 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14134 | 27 | — | 0190-sliders.js |
| shortValue | 14163 | 10 | — | 0190-sliders.js |
| zoom | 14173 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14204 | 134 | — | 0190-sliders.js |
| showPoint | 14338 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14364 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14412 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14413 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14418 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14434 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14438 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14439 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14454 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14483 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14493 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14514 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14577 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14588 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14599 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14609 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14635 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14651 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14672 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14679 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14686 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14705 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14723 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14725 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14738 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14765 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14767 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14772 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14785 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14793 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14795 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14815 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14838 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14844 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14851 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14870 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14901 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14913 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14926 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14928 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14933 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14939 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14940 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14942 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14943 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14950 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14961 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14989 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15057 | 62 | — | 0230-area.js |
| syncAreaBox | 15120 | 8 | — | 0230-area.js |
| setAreaOpen | 15130 | 11 | — | 0230-area.js |
| revToggled | 15143 | 11 | — | 0230-area.js |
| revFailed | 15162 | 6 | — | 0230-area.js |
| revLit | 15168 | 1 | — | 0230-area.js |
| revTo3d | 15169 | 25 | — | 0230-area.js |
| revHint | 15196 | 13 | — | 0230-area.js |
| revReady | 15211 | 7 | — | 0230-area.js |
| buildShapes | 15222 | 27 | — | 0230-area.js |
| buildShapes2d | 15249 | 1 | — | 0230-area.js |
| drawShape2d | 15252 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15264 | 23 | — | 0230-area.js |
| areaG | 15287 | 1 | — | 0230-area.js |
| areaTyped | 15291 | 1 | — | 0230-area.js |
| areaPairChanged | 15292 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15364 | 16 | — | 0230-area.js |
| findCrossings | 15384 | 35 | — | 0230-area.js |
| crossingsOver | 15422 | 12 | — | 0230-area.js |
| niceNumber | 15436 | 14 | — | 0230-area.js |
| short | 15450 | 1 | — | 0230-area.js |
| splitRoots | 15452 | 8 | — | 0230-area.js |
| computeArea | 15463 | 11 | — | 0230-area.js |
| areaNotDrawn | 15475 | 10 | — | 0230-area.js |
| areaKey | 15486 | 4 | — | 0230-area.js |
| showAreaMode | 15490 | 7 | — | 0230-area.js |
| setAreaMode | 15497 | 11 | — | 0230-area.js |
| revealArea | 15509 | 9 | — | 0230-area.js |
| computeAreaOnly | 15519 | 75 | — | 0230-area.js |
| seriesY | 15596 | 11 | — | 0230-area.js |
| drawArea | 15607 | 88 | — | 0230-area.js |
| fmtK | 15696 | 5 | — | 0230-area.js |
| revState | 15702 | 4 | — | 0230-area.js |
| revUndoable | 15706 | 12 | — | 0230-area.js |
| revRestore | 15718 | 7 | — | 0230-area.js |
| revOpen | 15726 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15745 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15746 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15748 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15753 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15765 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15768 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15783 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15817 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15824 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15832 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15853 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15863 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15867 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15922 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15924 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16062 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16089 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16171 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16317 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16349 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16362 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16378 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16379 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16381 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16393 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16406 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16413 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16417 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16428 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16634 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16651 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16816 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16834 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16837 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16861 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16881 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16888 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16913 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16926 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16992 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17105 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17140 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17153 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17183 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17205 | 1 | — | 0260-volume.js |
| shapeTo3d | 17207 | 7 | — | 0260-volume.js |
| buildVolume3d | 17214 | 143 | — | 0260-volume.js |
| volumeAuto | 17359 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17371 | 6 | — | 0260-volume.js |
| drawSphere | 17379 | 26 | — | 0260-volume.js |
| clearVolume | 17406 | 8 | — | 0260-volume.js |
| setVolumeShade | 17416 | 15 | — | 0260-volume.js |
| solidNow | 17439 | 7 | — | 0260-volume.js |
| showSolidValues | 17446 | 17 | — | 0260-volume.js |
| solidRefresh | 17464 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17469 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17476 | 30 | — | 0260-volume.js |
| volumeSetup | 17507 | 10 | — | 0260-volume.js |
| realRegion | 17527 | 10 | — | 0260-volume.js |
| findRealRegion | 17537 | 58 | — | 0260-volume.js |
| signChanges | 17596 | 9 | — | 0260-volume.js |
| polar | 17605 | 1 | — | 0260-volume.js |
| regionExpr | 17608 | 6 | — | 0260-volume.js |
| regionNumeric | 17616 | 10 | — | 0260-volume.js |
| regionDigits | 17627 | 1 | — | 0260-volume.js |
| regionExact | 17633 | 1 | — | 0260-volume.js |
| regionIntegral | 17636 | 9 | — | 0260-volume.js |
| aboutValue | 17646 | 1 | — | 0260-volume.js |
| computeVolume | 17649 | 32 | — | 0260-volume.js |
| encOffer | 17684 | 9 | — | 0260-volume.js |
| computeSurface | 17695 | 64 | — | 0260-volume.js |
| encD | 17782 | 1 | — | 0260-volume.js |
| encGrid | 17784 | 5 | — | 0260-volume.js |
| encParts | 17790 | 22 | — | 0260-volume.js |
| encEdge | 17814 | 14 | — | 0260-volume.js |
| nearSimples | 17829 | 12 | — | 0260-volume.js |
| nearSimple | 17841 | 1 | — | 0260-volume.js |
| shiftSq | 17843 | 1 | — | 0260-volume.js |
| encValues | 17845 | 1 | — | 0260-volume.js |
| encRound | 17847 | 39 | — | 0260-volume.js |
| encRect | 17888 | 33 | — | 0260-volume.js |
| encSum | 17923 | 28 | — | 0260-volume.js |
| encNumeric | 17953 | 6 | — | 0260-volume.js |
| encText | 17960 | 12 | — | 0260-volume.js |
| encExpr | 17974 | 13 | — | 0260-volume.js |
| encIntegral | 17989 | 20 | — | 0260-volume.js |
| encRegion | 18012 | 34 | — | 0260-volume.js |
| computeEnclosed | 18047 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18137 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18138 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18151 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18163 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18184 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18186 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18286 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18359 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18376 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18376 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18378 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18385 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18400 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18408 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18414 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18448 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18458 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18470 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18554 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18560 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18569 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18641 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18643 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18652 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18677 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18708 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18774 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18794 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18807 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18818 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18819 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18825 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18875 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18876 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18882 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18906 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18915 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18946 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18953 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18956 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18963 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18981 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18985 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19009 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19016 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19021 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19022 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19206 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19219 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19269 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19277 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19293 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19327 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19345 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19346 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19353 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19359 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19371 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19376 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19391 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19410 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19431 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19481 | 10 | — | 0290-3d-plot-1.js |
| labText | 19492 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19495 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19496 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19507 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19522 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19527 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19546 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19561 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19590 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19592 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19594 | 1 | — | 0290-3d-plot-1.js |
| digits | 19596 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19606 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19610 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19617 | 29 | — | 0290-3d-plot-1.js |
| digText | 19647 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19656 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19658 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19660 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19664 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19676 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19756 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19765 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19781 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19788 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19961 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19988 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20017 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20038 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20050 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20063 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20076 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20134 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20137 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20166 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20244 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20275 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20316 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20361 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20368 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20374 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20383 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20388 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20394 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20395 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20396 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20400 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20401 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20402 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20410 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20462 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20486 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20543 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20573 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20604 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20628 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20635 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20690 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20697 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20908 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20927 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20970 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20973 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20974 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20976 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20980 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20986 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21101 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21150 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21170 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21305 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21318 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21375 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21496 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21661 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21704 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21904 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21925 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21927 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21938 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21957 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21988 | 1 | — | 0310-3d-plot-3.js |
| pp | 21990 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21993 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22000 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22010 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22017 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22055 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22095 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22103 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22110 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22140 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22142 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22149 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22166 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22180 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22255 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22370 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22440 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22469 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22522 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22547 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22606 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22618 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22870 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22874 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23657 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23670 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23691 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23722 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23942 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23943 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23945 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23954 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23955 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23957 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23960 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23961 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23967 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23978 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23979 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23992 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24025 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24039 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24059 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24082 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24106 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24127 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24142 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24162 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24188 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24198 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24222 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24235 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24261 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24798 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24804 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24806 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24825 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24883 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24887 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24893 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24901 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24913 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25117 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25120 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25123 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25124 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25125 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25151 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25158 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25170 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25179 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25199 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25222 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25228 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25232 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25251 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25289 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25333 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25367 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25369 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25370 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25376 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25378 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25390 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25403 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25415 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25426 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25445 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25458 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25480 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25487 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25499 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25504 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25549 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25577 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25592 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25629 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25697 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25917 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25942 | 14 | — | 0380-user-definitions.js |
| noteNames | 25957 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25973 | 27 | — | 0380-user-definitions.js |
| renameDef | 26004 | 9 | — | 0380-user-definitions.js |
| defsNow | 26014 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26020 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26036 | 1 | — | 0380-user-definitions.js |
| openDefs | 26037 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26181 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26189 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26208 | 9 | — | 0390-exchange-rates.js |
| openRates | 26217 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26251 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26261 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26262 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26271 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26282 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26292 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26336 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26357 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26369 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26382 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26395 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26396 | 28 | — | 0400-history-search-selection.js |
| selKey | 26429 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26430 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26454 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26479 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26487 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26516 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26524 | 12 | — | 0400-history-search-selection.js |
| selMore | 26536 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26609 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26614 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26626 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26627 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26643 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26652 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26677 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26702 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26716 | 7 | — | 0410-memory-keys.js |
| showMemory | 26723 | 9 | — | 0410-memory-keys.js |
| memOp | 26738 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26755 | 3 | — | 0410-memory-keys.js |
| memAdd | 26758 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26813 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26818 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26835 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26845 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26851 | 5 | — | 0420-what-is-new.js |
| closeNews | 26858 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26859 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26910 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26933 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26934 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26937 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26948 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26950 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26979 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26989 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26994 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27003 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27053 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27055 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27071 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27080 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27089 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27107 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27129 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27147 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27156 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27173 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27176 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27182 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27191 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27201 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27212 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27236 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27257 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27258 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27272 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27278 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27284 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27299 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27403 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27410 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27438 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27444 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27453 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27460 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27467 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27469 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27475 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27480 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27485 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27486 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27487 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27496 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27501 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27512 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27519 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27543 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27546 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27563 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27594 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27601 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27604 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27607 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27611 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27622 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27641 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27860 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27878 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27880 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27888 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27891 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27900 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27907 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27914 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27942 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27943 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27947 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27959 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27973 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28035 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28068 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28156 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28169 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28202 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28266 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28268 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28306 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28313 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28315 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28322 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28325 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28329 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28329 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28331 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28332 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28333 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28335 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28337 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28350 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28354 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28355 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28359 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28418 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28428 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28438 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28536 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28610 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28659 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28733 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28773 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28779 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28837 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28844 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28846 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28867 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28868 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28870 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28873 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28874 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28920 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28935 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28939 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28945 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28951 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28997 | 1 | — | 0450-conversion.js |
| fuelFrom | 28998 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29001 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29020 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29022 | 5 | — | 0460-statistics-1.js |
| statNum | 29028 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29043 | 5 | — | 0460-statistics-1.js |
| statVal | 29052 | 4 | — | 0460-statistics-1.js |
| statPlain | 29064 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29075 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29087 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29099 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29112 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29119 | 4 | — | 0460-statistics-1.js |
| statMedian | 29129 | 1 | — | 0460-statistics-1.js |
| statSum | 29133 | 5 | — | 0460-statistics-1.js |
| statOne | 29139 | 17 | — | 0460-statistics-1.js |
| allSame | 29159 | 1 | — | 0460-statistics-1.js |
| statLine | 29162 | 17 | — | 0460-statistics-1.js |
| statR2 | 29181 | 10 | — | 0460-statistics-1.js |
| statModels | 29192 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29311 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29321 | 19 | — | 0460-statistics-1.js |
| slipKey | 29368 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29370 | 155 | — | 0460-statistics-1.js |
| importDecode | 29540 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29557 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29578 | 7 | — | 0460-statistics-1.js |
| importParse | 29586 | 33 | — | 0460-statistics-1.js |
| importFailText | 29619 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29630 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29645 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29720 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29744 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29750 | 2 | — | 0460-statistics-1.js |
| noteWord | 29754 | 1 | — | 0460-statistics-1.js |
| noteUses | 29756 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29770 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30441 | 9 | — | 0460-statistics-1.js |
| DISTS | 30451 | 7 | — | 0460-statistics-1.js |
| distCheck | 30460 | 7 | — | 0460-statistics-1.js |
| distPdf | 30468 | 14 | — | 0460-statistics-1.js |
| distMoments | 30503 | 7 | — | 0470-statistics-2.js |
| distRange | 30510 | 8 | — | 0470-statistics-2.js |
| distExpr | 30524 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30541 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30584 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30612 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30628 | 8 | — | 0470-statistics-2.js |
| tickNum | 30636 | 1 | — | 0470-statistics-2.js |
| binStep | 30640 | 10 | — | 0470-statistics-2.js |
| statPoly | 30651 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30672 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30674 | 1 | — | 0470-statistics-2.js |
| statsNow | 30680 | 1 | — | 0470-statistics-2.js |
| statsWith | 30687 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30699 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30722 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30736 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31474 | 5 | — | 0470-statistics-2.js |
| convertPane | 31481 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31488 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31900 | 1 | — | 0480-tools-1.js |
| toolMatches | 31901 | 6 | — | 0480-tools-1.js |
| toolTexts | 31912 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31925 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31934 | 4 | — | 0480-tools-1.js |
| toolMoment | 31943 | 1 | — | 0480-tools-1.js |
| toolCopy | 31944 | 1 | — | 0480-tools-1.js |
| toolKeep | 31945 | 1 | — | 0480-tools-1.js |
| toolMemo | 31947 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31948 | 1 | — | 0480-tools-1.js |
| itApi | 31949 | 8 | — | 0480-tools-1.js |
| loadCAD | 31958 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31964 | 4 | — | 0480-tools-1.js |
| cadApi | 31968 | 12 | — | 0480-tools-1.js |
| openCAD | 31980 | 4 | — | 0480-tools-1.js |
| pickCad | 31986 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32011 | 8 | — | 0480-tools-1.js |
| cadArrived | 32019 | 26 | — | 0480-tools-1.js |
| loadAR | 32046 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32049 | 4 | — | 0480-tools-1.js |
| arApi | 32055 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32062 | 3 | — | 0480-tools-1.js |
| loadTech | 32068 | 4 | — | 0480-tools-1.js |
| jsonOf | 32072 | 1 | — | 0480-tools-1.js |
| techApi | 32073 | 23 | — | 0480-tools-1.js |
| openTech | 32096 | 3 | — | 0480-tools-1.js |
| addToolLine | 32101 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32115 | 1 | — | 0480-tools-1.js |
| itKindOf | 32120 | 15 | — | 0480-tools-1.js |
| itWork | 32135 | 4 | — | 0480-tools-1.js |
| itPreview | 32140 | 8 | — | 0480-tools-1.js |
| itCommit | 32149 | 8 | — | 0480-tools-1.js |
| updateItBand | 32160 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32176 | 3 | — | 0480-tools-1.js |
| useTool | 32179 | 11 | — | 0480-tools-1.js |
| toolRow | 32190 | 5 | — | 0480-tools-1.js |
| openTools | 32195 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32261 | 2 | — | 0480-tools-1.js |
| PV | 32264 | 23 | — | 0480-tools-1.js |
| PHYS | 32289 | 144 | — | 0480-tools-1.js |
| sigDigits | 32434 | 8 | — | 0480-tools-1.js |
| sigRound | 32444 | 13 | — | 0480-tools-1.js |
| unitShow | 32458 | 1 | — | 0480-tools-1.js |
| supNum | 32459 | 1 | — | 0480-tools-1.js |
| unitDim | 32462 | 8 | — | 0480-tools-1.js |
| physValue | 32472 | 15 | — | 0480-tools-1.js |
| physParse | 32488 | 6 | — | 0480-tools-1.js |
| physSolve | 32495 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32536 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32737 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32738 | 1 | — | 0480-tools-1.js |
| prRng | 32741 | 5 | — | 0480-tools-1.js |
| prGcd | 32746 | 1 | — | 0480-tools-1.js |
| prQ | 32747 | 1 | — | 0480-tools-1.js |
| prQtext | 32748 | 1 | — | 0480-tools-1.js |
| prPoly | 32751 | 9 | — | 0480-tools-1.js |
| prMake | 32761 | 75 | — | 0480-tools-1.js |
| prSteps | 32837 | 1 | — | 0480-tools-1.js |
| prAsk | 32838 | 6 | — | 0480-tools-1.js |
| prAnswer | 32845 | 8 | — | 0480-tools-1.js |
| prParts | 32854 | 7 | — | 0480-tools-1.js |
| prJudge | 32862 | 23 | — | 0480-tools-1.js |
| prHint | 32886 | 11 | — | 0480-tools-1.js |
| prRedo | 32897 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32898 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32899 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32903 | 2 | — | 0480-tools-1.js |
| prIsIT | 32905 | 1 | — | 0480-tools-1.js |
| prSub | 32906 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32907 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32908 | 76 | — | 0480-tools-1.js |
| prAskIT | 32984 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33010 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33022 | 18 | — | 0480-tools-1.js |
| prHintIT | 33041 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33069 | 32 | — | 0480-tools-1.js |
| itGoName | 33217 | 6 | — | 0490-tools-2.js |
| itGo | 33223 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33228 | 23 | — | 0490-tools-2.js |
| openITIndex | 33251 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33265 | 13 | — | 0490-tools-2.js |
| prPrint | 33278 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33288 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33398 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33482 | 1 | — | 0490-tools-2.js |
| cardOf | 33491 | 1 | — | 0490-tools-2.js |
| levelName | 33492 | 1 | — | 0490-tools-2.js |
| openLearn | 33493 | 30 | — | 0490-tools-2.js |
| cardGraph | 33524 | 34 | — | 0490-tools-2.js |
| cardExample | 33562 | 18 | — | 0490-tools-2.js |
| cardSection | 33580 | 1 | — | 0490-tools-2.js |
| symLearned | 33597 | 1 | — | 0490-tools-2.js |
| symDictInto | 33598 | 26 | — | 0490-tools-2.js |
| symExample | 33628 | 7 | — | 0490-tools-2.js |
| symSlider | 33636 | 25 | — | 0490-tools-2.js |
| openSymCard | 33662 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33689 | 33 | — | 0490-tools-2.js |
| openCard | 33723 | 34 | — | 0490-tools-2.js |
| autoArgs | 33758 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33768 | 27 | — | 0490-tools-2.js |
| keyWhere | 33799 | 8 | — | 0490-tools-2.js |
| howShown | 33807 | 1 | — | 0490-tools-2.js |
| howGo | 33808 | 1 | — | 0490-tools-2.js |
| howRow | 33809 | 9 | — | 0490-tools-2.js |
| cardForLine | 33819 | 24 | — | 0490-tools-2.js |
| cardKeys | 33844 | 1 | — | 0490-tools-2.js |
| cardHow | 33849 | 7 | — | 0490-tools-2.js |
| lsE | 33857 | 1 | — | 0490-tools-2.js |
| lsS | 33858 | 1 | — | 0490-tools-2.js |
| ownText | 33860 | 1 | — | 0490-tools-2.js |
| lessonFill | 33871 | 10 | — | 0490-tools-2.js |
| prHow | 33883 | 1 | — | 0490-tools-2.js |
| unitSheet | 33886 | 10 | — | 0490-tools-2.js |
| newestLine | 33899 | 1 | — | 0490-tools-2.js |
| openToolId | 33900 | 1 | — | 0490-tools-2.js |
| open3dTry | 33901 | 7 | — | 0490-tools-2.js |
| needLine | 33908 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33909 | 36 | — | 0490-tools-2.js |
| openAppCard | 33945 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33964 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33969 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33977 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33989 | 8 | — | 0500-lists.js |
| openLists | 33997 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34007 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34074 | 2 | — | 0510-result-actions.js |
| copyActs | 34076 | 1 | — | 0510-result-actions.js |
| valueSheet | 34077 | 6 | — | 0510-result-actions.js |
| resultSheet | 34091 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34104 | 7 | — | 0510-result-actions.js |
| keepResult | 34118 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34291 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34496 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34536 | 1 | — | 0520-settings.js |
| updateChips | 34537 | 12 | — | 0520-settings.js |
| fitBar | 34555 | 8 | — | 0520-settings.js |
| fitEntry | 34573 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34589 | 10 | — | 0520-settings.js |
| precisionSheet | 34600 | 14 | — | 0520-settings.js |
| cycle | 34614 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34640 | 5 | — | 0530-about.js |
| shareApp | 34646 | 6 | — | 0530-about.js |
| sendFeedback | 34654 | 9 | — | 0530-about.js |
| openAbout | 34663 | 51 | — | 0530-about.js |
| loadLicenses | 34715 | 10 | — | 0530-about.js |
| openLicenses | 34725 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34755 | 1 | — | 0540-pro.js |
| proPrompt | 34761 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34798 | 5 | — | 0540-pro.js |
| openTerms | 34806 | 1 | — | 0540-pro.js |
| cautionLine | 34812 | 4 | — | 0540-pro.js |
| joinSentences | 34817 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34822 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34834 | 1 | — | 0540-pro.js |
| PRO_LINE | 34836 | 24 | — | 0540-pro.js |
| PRO_INFO | 34861 | 32 | — | 0540-pro.js |
| proFeatures | 34897 | 7 | — | 0540-pro.js |
| proIco | 34927 | 6 | — | 0540-pro.js |
| freeFeatures | 34934 | 6 | — | 0540-pro.js |
| openPro | 34940 | 7 | — | 0540-pro.js |
| proStrip | 34951 | 18 | — | 0540-pro.js |
| fillPro | 34969 | 78 | — | 0540-pro.js |
| buyPro | 35047 | 4 | — | 0540-pro.js |
| restorePro | 35051 | 5 | — | 0540-pro.js |
| proChanged | 35057 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35073 | 30 | — | 0550-export.js |
| plainNumber | 35108 | 4 | — | 0550-export.js |
| clearHistImport | 35120 | 4 | histImport | 0550-export.js |
| importHistory | 35124 | 6 | histImport | 0550-export.js |
| csvContext | 35145 | 6 | — | 0550-export.js |
| readContext | 35151 | 13 | — | 0550-export.js |
| mapSnapshot | 35164 | 1 | — | 0550-export.js |
| fitFormOk | 35169 | 1 | — | 0550-export.js |
| histArith | 35170 | 1 | — | 0550-export.js |
| histValueOk | 35171 | 1 | — | 0550-export.js |
| saysExact | 35174 | 1 | — | 0550-export.js |
| keptValueOk | 35175 | 1 | — | 0550-export.js |
| histDec | 35183 | 1 | — | 0550-export.js |
| histKindCell | 35191 | 1 | — | 0550-export.js |
| histValueCell | 35198 | 1 | — | 0550-export.js |
| histSolFits | 35201 | 9 | — | 0550-export.js |
| histValueFits | 35213 | 21 | — | 0550-export.js |
| histToolFromFile | 35238 | 15 | — | 0550-export.js |
| exprForm | 35257 | 1 | — | 0550-export.js |
| histKeyExpr | 35258 | 1 | — | 0550-export.js |
| histFromComma | 35260 | 7 | — | 0550-export.js |
| histFromFile | 35271 | 6 | — | 0550-export.js |
| histExprFromFile | 35280 | 4 | — | 0550-export.js |
| histMinute | 35286 | 1 | — | 0550-export.js |
| histFileSame | 35299 | 23 | — | 0550-export.js |
| histAnswerKey | 35325 | 6 | — | 0550-export.js |
| histSameLine | 35334 | 2 | — | 0550-export.js |
| renumberRead | 35340 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35355 | 6 | — | 0550-export.js |
| parseHistoryFile | 35362 | 91 | — | 0550-export.js |
| histCsvKey | 35478 | 1 | — | 0550-export.js |
| readHistoryFile | 35487 | 85 | histPinned | 0550-export.js |
| historyFileText | 35576 | 1 | — | 0550-export.js |
| exportHistory | 35579 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35610 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35615 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35623 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35633 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35639 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35648 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35666 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35696 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35719 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35726 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35761 | 7 | — | 0570-back-pause.js |
| resetKeys | 35772 | 5 | — | 0570-back-pause.js |
| resetSheet | 35777 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35802 | 12 | — | 0570-back-pause.js |
| undoReady | 35816 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35820 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35822 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35825 | 7 | — | 0570-back-pause.js |
| resetAll | 35832 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35862 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35871 | 23 | — | 0570-back-pause.js |
| defsOf | 35894 | 1 | — | 0570-back-pause.js |
| namesGone | 35896 | 10 | — | 0570-back-pause.js |
| putBackLater | 35909 | 7 | — | 0570-back-pause.js |
| lostSheet | 35918 | 10 | — | 0570-back-pause.js |
| resetUndo | 35928 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35989 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35998 | 4 | — | 0570-back-pause.js |
| plainObj | 36002 | 1 | — | 0570-back-pause.js |
| keptInner | 36004 | 1 | — | 0570-back-pause.js |
| nameOk | 36006 | 1 | — | 0570-back-pause.js |
| textOk | 36007 | 1 | — | 0570-back-pause.js |
| defVarOk | 36008 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36009 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36012 | 2 | — | 0570-back-pause.js |
| backupValue | 36015 | 57 | — | 0570-back-pause.js |
| backupCheck | 36075 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36124 | 4 | — | 0570-back-pause.js |
| utf8Size | 36149 | 10 | — | 0570-back-pause.js |
| megabytes | 36159 | 1 | — | 0570-back-pause.js |
| groupedInt | 36160 | 1 | — | 0570-back-pause.js |
| backupOver | 36162 | 35 | — | 0570-back-pause.js |
| backupData | 36198 | 24 | — | 0570-back-pause.js |
| backupExport | 36222 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36259 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36273 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36291 | 13 | — | 0570-back-pause.js |
| backupArrived | 36305 | 7 | — | 0570-back-pause.js |
| backupSheet | 36313 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36343 | 1 | — | 0570-back-pause.js |
| defineEach | 36345 | 12 | — | 0570-back-pause.js |
| backupApply | 36357 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36408 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36409 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36442 | 3 | — | 0580-boot.js |
| activeSkin | 36445 | 1 | — | 0580-boot.js |
| skinFace | 36447 | 6 | — | 0580-boot.js |
| openSettingAt | 36454 | 8 | — | 0580-boot.js |
| openThemes | 36463 | 5 | — | 0580-boot.js |
| closeSkinTip | 36473 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36474 | 21 | skinTip | 0580-boot.js |
| tellBars | 36498 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36508 | 7 | — | 0580-boot.js |
| addKeyHint | 36516 | 4 | — | 0580-boot.js |
| syncKeyHints | 36520 | 6 | — | 0580-boot.js |
| fitKeyHints | 36528 | 13 | — | 0580-boot.js |
| applyTheme | 36542 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36573 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36597 | 20 | — | 0580-boot.js |
| chooseLanguage | 36620 | 5 | — | 0580-boot.js |
| langAutoLabel | 36626 | 5 | — | 0580-boot.js |
| langAutoNote | 36631 | 1 | — | 0580-boot.js |
| setLanguage | 36632 | 25 | — | 0580-boot.js |
| boot | 36681 | 29 | — | 0580-boot.js |
| startupMark | 36715 | 8 | — | 0580-boot.js |
| startEngine | 36723 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
